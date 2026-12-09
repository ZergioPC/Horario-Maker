import { DIAS, HORAS, cellKey } from '../constants/horarios';
import { PALETA_PREDETERMINADA } from '../constants/paletas';
import { normalizarCreditos, parsearCreditos } from './horarios';

const VERSION_SOPORTADA = 1;
const TAMANO_MAXIMO_ARCHIVO = 1024 * 1024;

const DIAS_POR_NOMBRE = {
  lu: 'LU',
  lunes: 'LU',
  ma: 'MA',
  martes: 'MA',
  mi: 'MI',
  miercoles: 'MI',
  ju: 'JU',
  jueves: 'JU',
  vi: 'VI',
  viernes: 'VI',
  sa: 'SA',
  sabado: 'SA',
};

const IDS_COLOR = new Set(PALETA_PREDETERMINADA.colores.map((color) => color.id));

const normalizarTexto = (valor) =>
  String(valor)
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const normalizarDia = (valor) => {
  if (typeof valor === 'number' && Number.isInteger(valor)) {
    return DIAS[valor - 1] ?? null;
  }
  const texto = normalizarTexto(valor);
  if (/^[1-6]$/.test(texto)) return DIAS[Number(texto) - 1] ?? null;
  return DIAS_POR_NOMBRE[texto] ?? null;
};

const normalizarHora = (valor) => {
  if (typeof valor === 'number') {
    return Number.isInteger(valor) && HORAS.includes(valor) ? valor : null;
  }
  const coincidencia = String(valor)
    .trim()
    .match(/^(\d{1,2})(?::(\d{2}))?$/);
  if (!coincidencia) return null;
  if ((coincidencia[2] ?? '00') !== '00') return null;
  const hora = Number(coincidencia[1]);
  return HORAS.includes(hora) ? hora : null;
};

const esObjeto = (valor) =>
  valor !== null && typeof valor === 'object' && !Array.isArray(valor);

const esTextoValido = (valor) =>
  typeof valor === 'string' && valor.trim().length > 0;

const esValorVacio = (valor) =>
  valor === undefined ||
  valor === null ||
  (typeof valor === 'string' && valor.trim() === '');

const resolverColor = (valor) =>
  typeof valor === 'string' && IDS_COLOR.has(valor) ? valor : null;

const normalizarMateria = (cruda, indice, estado) => {
  const errores = [];
  const advertencias = [];
  const autorrellenos = [];
  const agregarError = (campo, mensaje) =>
    errores.push({ indice, campo, mensaje });

  if (!esObjeto(cruda)) {
    agregarError('materia', 'Debe ser un objeto con nombre y horas');
    return { materia: null, errores, advertencias, autorrellenos };
  }

  const nombre = esTextoValido(cruda.nombre) ? cruda.nombre.trim() : null;
  if (!nombre) agregarError('nombre', 'El nombre es obligatorio');

  const etiqueta = nombre
    ? `Materia ${indice + 1} (${nombre})`
    : `Materia ${indice + 1}`;

  let grupo = esTextoValido(cruda.grupo) ? cruda.grupo.trim() : null;
  if (!grupo) {
    grupo = 'A';
    autorrellenos.push(
      `${etiqueta}: no se encontró el grupo; se asignó "A"`
    );
  }

  const horas = [];
  if (!Array.isArray(cruda.horas) || cruda.horas.length === 0) {
    agregarError('horas', 'Debes incluir al menos una hora');
  } else {
    const claves = new Set();
    cruda.horas.forEach((entrada, posicion) => {
      const campo = `horas[${posicion}]`;
      if (!esObjeto(entrada)) {
        agregarError(campo, 'Cada hora debe ser un objeto { dia, hora }');
        return;
      }
      const dia = normalizarDia(entrada.dia);
      const hora = normalizarHora(entrada.hora);
      if (!dia) {
        agregarError(`${campo}.dia`, `Día "${entrada.dia}" no válido`);
      }
      if (hora === null) {
        agregarError(`${campo}.hora`, `Hora "${entrada.hora}" no válida`);
      }
      if (!dia || hora === null) return;
      const clave = cellKey(dia, hora);
      if (claves.has(clave)) {
        advertencias.push(
          `Se omitió una hora duplicada en la materia ${indice + 1} (${dia} ${hora}:00)`
        );
        return;
      }
      claves.add(clave);
      horas.push({ dia, hora });
    });
  }

  if (errores.length > 0) {
    return { materia: null, errores, advertencias, autorrellenos: [] };
  }

  const creditosRecibidos = cruda.creditos;
  if (parsearCreditos(creditosRecibidos) === null) {
    if (esValorVacio(creditosRecibidos)) {
      autorrellenos.push(
        `${etiqueta}: no se encontraron créditos; se asignó 0`
      );
    } else {
      autorrellenos.push(
        `${etiqueta}: los créditos "${creditosRecibidos}" no son válidos; se asignó 0`
      );
    }
  }

  let colorId = resolverColor(cruda.colorId ?? cruda.color);
  if (!colorId) {
    colorId = estado.colores[estado.siguiente % estado.colores.length];
    estado.siguiente += 1;
    const colorRecibido = cruda.colorId ?? cruda.color;
    if (esValorVacio(colorRecibido)) {
      autorrellenos.push(
        `${etiqueta}: no se encontró color; se asignó "${colorId}"`
      );
    } else {
      autorrellenos.push(
        `${etiqueta}: el color "${colorRecibido}" no es válido; se asignó "${colorId}"`
      );
    }
  }

  return {
    materia: { nombre, grupo, creditos: normalizarCreditos(creditosRecibidos), colorId, horas },
    errores,
    advertencias,
    autorrellenos,
  };
};

// Convierte el texto de un archivo o de un textarea en materias listas para
// guardar. Es tolerante con formatos comunes (días con nombre, horas "7:00")
// y devuelve todos los errores encontrados para poder corregir el archivo.
const parsearMateriasJSON = (texto) => {
  const resultado = {
    materias: [],
    errores: [],
    advertencias: [],
    autorrellenos: [],
  };

  if (typeof texto !== 'string' || texto.trim() === '') {
    resultado.errores.push({
      indice: null,
      campo: 'archivo',
      mensaje: 'El contenido está vacío',
    });
    return resultado;
  }

  let datos;
  try {
    datos = JSON.parse(texto);
  } catch {
    resultado.errores.push({
      indice: null,
      campo: 'json',
      mensaje: 'El JSON no es válido. Revisa comas, comillas y llaves.',
    });
    return resultado;
  }

  let lista;
  if (Array.isArray(datos)) {
    lista = datos;
  } else if (esObjeto(datos) && Array.isArray(datos.materias)) {
    if (datos.version !== undefined && datos.version !== VERSION_SOPORTADA) {
      resultado.advertencias.push(
        `Versión ${datos.version} desconocida; se intentará leer como versión ${VERSION_SOPORTADA}`
      );
    }
    lista = datos.materias;
  } else {
    resultado.errores.push({
      indice: null,
      campo: 'estructura',
      mensaje: 'Se esperaba un objeto con "materias" o un array de materias',
    });
    return resultado;
  }

  if (lista.length === 0) {
    resultado.errores.push({
      indice: null,
      campo: 'materias',
      mensaje: 'No hay materias para importar',
    });
    return resultado;
  }

  const estado = {
    colores: PALETA_PREDETERMINADA.colores.map((color) => color.id),
    siguiente: 0,
  };

  lista.forEach((cruda, indice) => {
    const { materia, errores, advertencias, autorrellenos } =
      normalizarMateria(cruda, indice, estado);
    resultado.errores.push(...errores);
    resultado.advertencias.push(...advertencias);
    resultado.autorrellenos.push(...autorrellenos);
    if (materia) resultado.materias.push(materia);
  });

  return resultado;
};

// Clave estable para no importar dos veces la misma materia. Ignora
// mayúsculas, tildes y el orden en que vengan las horas.
const claveMateria = ({ nombre, grupo, horas }) => {
  const horasClave = horas
    .map(({ dia, hora }) => cellKey(dia, hora))
    .sort()
    .join('|');
  return `${normalizarTexto(nombre)}|${normalizarTexto(grupo)}|${horasClave}`;
};

const leerArchivoJSON = async (archivo) => {
  if (!archivo) throw new Error('No se seleccionó ningún archivo');
  if (archivo.size > TAMANO_MAXIMO_ARCHIVO) {
    throw new Error('El archivo supera el tamaño máximo de 1 MB');
  }
  return archivo.text();
};

export {
  claveMateria,
  leerArchivoJSON,
  normalizarDia,
  normalizarHora,
  parsearMateriasJSON,
};
