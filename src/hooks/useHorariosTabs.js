import { useEffect, useMemo } from 'react';

import { useLocalStorageState } from './useLocalStorageState';
import {
  COLOR_PREDETERMINADO_ID,
  PALETA_PREDETERMINADA,
} from '../constants/paletas';
import { getConflicts, normalizarCreditos } from '../utils/horarios';
import { claveMateria } from '../utils/importarMaterias';

const CLAVE_MATERIAS = 'horario-maker:materias';
const CLAVE_TABS = 'horario-maker:tabs';
const CLAVE_TAB_ACTIVO = 'horario-maker:tabActivoId';

// Migra materias antiguas: les asigna un color de la paleta si no tienen
// `colorId` (para que sigan viéndose distintas entre sí) y completa `creditos`
// con 0 cuando la propiedad no existe o no es válida.
const normalizarMaterias = (materias) => {
  if (!Array.isArray(materias)) return [];
  const { colores } = PALETA_PREDETERMINADA;
  return materias.map((materia, indice) => {
    const colorId = materia.colorId ?? colores[indice % colores.length].id;
    const creditos = normalizarCreditos(materia.creditos);
    if (materia.colorId === colorId && materia.creditos === creditos) {
      return materia;
    }
    return { ...materia, colorId, creditos };
  });
};

const normalizarTabs = (tabs) =>
  Array.isArray(tabs) && tabs.length > 0
    ? tabs
    : [{ id: crypto.randomUUID(), nombre: 'Horario 1', idsEnTablero: [] }];

const useHorariosTabs = () => {
  const [materias, setMaterias] = useLocalStorageState(CLAVE_MATERIAS, [], normalizarMaterias);
  const [tabs, setTabs] = useLocalStorageState(CLAVE_TABS, normalizarTabs, normalizarTabs);
  const [tabActivoId, setTabActivoId] = useLocalStorageState(
    CLAVE_TAB_ACTIVO,
    () => tabs[0].id,
    (id) => (tabs.some((tab) => tab.id === id) ? id : tabs[0].id)
  );

  // Red de seguridad: si la app ya estaba abierta con materias antiguas (por
  // ejemplo tras una actualización en caliente), completa sus colores y
  // créditos y deja el resultado persistido en localStorage.
  useEffect(() => {
    const normalizadas = normalizarMaterias(materias);
    if (normalizadas.some((materia, indice) => materia !== materias[indice])) {
      setMaterias(normalizadas);
    }
  }, [materias, setMaterias]);

  const tabActivo = tabs.find((tab) => tab.id === tabActivoId) ?? tabs[0];

  const actualizarTab = (id, fn) => {
    setTabs((prev) => prev.map((tab) => (tab.id === id ? fn(tab) : tab)));
  };

  const crearTab = (nombre) => {
    const tab = {
      id: crypto.randomUUID(),
      nombre: nombre.trim() || `Horario ${tabs.length + 1}`,
      idsEnTablero: [],
    };
    setTabs((prev) => [...prev, tab]);
    setTabActivoId(tab.id);
  };

  const cerrarTab = (id) => {
    if (tabs.length <= 1) {
      alert ("Debe haber un horario disponible")
      return;
    }

    const indice = tabs.findIndex((tab) => tab.id === id);
    
    if (!confirm("Desea borrar " + tabs[indice].nombre + "?")) return;
    console.log(tabs[indice]);
    
    if (indice === -1) return;
    const proximos = tabs.filter((tab) => tab.id !== id);
    setTabs(proximos);
    if (tabActivoId === id) {
      const siguiente = proximos[Math.min(indice, proximos.length - 1)];
      setTabActivoId(siguiente.id);
    }
  };

  const activarTab = (id) => setTabActivoId(id);

  const crearMateria = ({ nombre, grupo, horas, creditos, colorId }) => {
    const materia = {
      id: crypto.randomUUID(),
      nombre,
      grupo,
      horas,
      creditos: normalizarCreditos(creditos),
      colorId: colorId ?? COLOR_PREDETERMINADO_ID,
    };
    setMaterias((prev) => [...prev, materia]);
  };

  const editarMateria = (id, { nombre, grupo, creditos, colorId }) => {
    setMaterias((prev) =>
      prev.map((materia) =>
        materia.id === id
          ? {
              ...materia,
              nombre,
              grupo,
              creditos: normalizarCreditos(creditos ?? materia.creditos),
              colorId: colorId ?? materia.colorId,
            }
          : materia
      )
    );
  };

  // Importa materias ya normalizadas por `parsearMateriasJSON`. Omite las que
  // ya existen (misma materia, grupo y horas) y las añade solo a la lista
  // global; el usuario decide después cuáles pasar al tablero.
  const importarMaterias = (nuevas) => {
    if (!Array.isArray(nuevas) || nuevas.length === 0) {
      return { importadas: 0, duplicadas: 0 };
    }

    const existentes = new Set(materias.map(claveMateria));
    const unicas = [];
    for (const materia of nuevas) {
      const clave = claveMateria(materia);
      if (existentes.has(clave)) continue;
      existentes.add(clave);
      unicas.push({ ...materia, id: crypto.randomUUID() });
    }

    if (unicas.length > 0) {
      setMaterias((prev) => [...prev, ...unicas]);
    }

    return {
      importadas: unicas.length,
      duplicadas: nuevas.length - unicas.length,
    };
  };

  const toggleEnTablero = (id) => {
    actualizarTab(tabActivo.id, (tab) => ({
      ...tab,
      idsEnTablero: tab.idsEnTablero.includes(id)
        ? tab.idsEnTablero.filter((pid) => pid !== id)
        : [...tab.idsEnTablero, id],
    }));
  };

  const eliminarMateria = (id) => {
    setMaterias((prev) => prev.filter((materia) => materia.id !== id));
    setTabs((prev) =>
      prev.map((tab) => ({
        ...tab,
        idsEnTablero: tab.idsEnTablero.filter((pid) => pid !== id),
      }))
    );
  };

  const quitarDelTablero = (id) => {
    actualizarTab(tabActivo.id, (tab) => ({
      ...tab,
      idsEnTablero: tab.idsEnTablero.filter((pid) => pid !== id),
    }));
  };

  const conflictos = useMemo(
    () => getConflicts(materias, tabActivo.idsEnTablero),
    [materias, tabActivo]
  );

  // Suma de créditos de las materias que están en el tablero del horario activo.
  const creditosTotales = useMemo(() => {
    const ids = new Set(tabActivo.idsEnTablero);
    return materias.reduce(
      (total, materia) =>
        ids.has(materia.id) ? total + normalizarCreditos(materia.creditos) : total,
      0
    );
  }, [materias, tabActivo]);

  return {
    materias,
    tabs,
    tabActivoId,
    conflictos,
    creditosTotales,
    crearTab,
    cerrarTab,
    activarTab,
    crearMateria,
    editarMateria,
    importarMaterias,
    eliminarMateria,
    toggleEnTablero,
    quitarDelTablero,
  };
};

export { useHorariosTabs };
