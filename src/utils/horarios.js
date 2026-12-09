import { cellKey } from '../constants/horarios';

const CREDITOS_MIN = 0;
const CREDITOS_MAX = 99;

// Devuelve los créditos como entero dentro de [0, 99] o `null` si el valor no
// es válido. Se usa tanto para validar formularios como para migrar datos.
const parsearCreditos = (valor) => {
  if (typeof valor === 'number') {
    return Number.isInteger(valor) && valor >= CREDITOS_MIN && valor <= CREDITOS_MAX
      ? valor
      : null;
  }
  if (typeof valor === 'string' && valor.trim() !== '') {
    const numero = Number(valor);
    return Number.isInteger(numero) &&
      numero >= CREDITOS_MIN &&
      numero <= CREDITOS_MAX
      ? numero
      : null;
  }
  return null;
};

// Las materias antiguas (o con un valor inválido) reciben 0 para que la
// propiedad `creditos` siempre exista.
const normalizarCreditos = (valor) => parsearCreditos(valor) ?? CREDITOS_MIN;

const tieneHorasDuplicadas = (horas) => {
  const claves = new Set();
  for (const { dia, hora } of horas) {
    const clave = cellKey(dia, hora);
    if (claves.has(clave)) return true;
    claves.add(clave);
  }
  return false;
};

const validateMateria = ({ nombre, grupo, horas, creditos }) => {
  const errores = {};
  if (!nombre || !nombre.trim()) errores.nombre = 'El nombre es obligatorio';
  if (!grupo || !grupo.trim()) errores.grupo = 'El grupo es obligatorio';
  if (
    creditos !== undefined &&
    creditos !== null &&
    parsearCreditos(creditos) === null
  ) {
    errores.creditos = `Los créditos deben ser un número entero entre ${CREDITOS_MIN} y ${CREDITOS_MAX}`;
  }
  if (!Array.isArray(horas) || horas.length === 0) {
    errores.horas = 'Debes elegir al menos una hora';
  } else if (tieneHorasDuplicadas(horas)) {
    errores.horas = 'Una materia no puede repetir el mismo día y hora';
  }
  return errores;
};

const getMateriasEnTablero = (materias, idsEnTablero) =>
  idsEnTablero
    .map((id) => materias.find((materia) => materia.id === id))
    .filter(Boolean);

const getConflicts = (materias, idsEnTablero) => {
  const enTablero = getMateriasEnTablero(materias, idsEnTablero);
  const porCelda = new Map();
  for (const materia of enTablero) {
    for (const { dia, hora } of materia.horas) {
      const clave = cellKey(dia, hora);
      const actual = porCelda.get(clave) ?? [];
      actual.push(materia);
      porCelda.set(clave, actual);
    }
  }
  return porCelda;
};

export {
  CREDITOS_MIN,
  CREDITOS_MAX,
  normalizarCreditos,
  parsearCreditos,
  tieneHorasDuplicadas,
  validateMateria,
  getMateriasEnTablero,
  getConflicts,
};
