import { useEffect, useState } from 'react';

import {
  FECHA_NOVEDADES,
  NOVEDADES_STORAGE_KEY,
} from '../constants/novedades';

const CLAVE_PREFIJO = 'horario-maker:';

const leerFechaGuardada = () => {
  try {
    return window.localStorage.getItem(NOVEDADES_STORAGE_KEY);
  } catch {
    return null;
  }
};

const guardarFecha = (fecha) => {
  try {
    window.localStorage.setItem(NOVEDADES_STORAGE_KEY, fecha);
  } catch {
    // almacenamiento no disponible o lleno
  }
};

// Se considera primera visita si la app todavía no ha guardado nada suyo. Así
// los usuarios que ya la usaban antes de este sistema no cuentan como nuevos.
const esPrimeraVisita = () => {
  try {
    for (let indice = 0; indice < window.localStorage.length; indice += 1) {
      const clave = window.localStorage.key(indice);
      if (clave?.startsWith(CLAVE_PREFIJO) && clave !== NOVEDADES_STORAGE_KEY) {
        return false;
      }
    }
  } catch {
    return true;
  }
  return true;
};

const calcularEstadoInicial = () => {
  const primeraVisita = esPrimeraVisita();
  const fechaGuardada = leerFechaGuardada();

  return {
    primeraVisita,
    abierto:
      Boolean(FECHA_NOVEDADES) &&
      !primeraVisita &&
      fechaGuardada !== FECHA_NOVEDADES,
  };
};

const useNovedades = () => {
  const [estadoInicial] = useState(calcularEstadoInicial);
  const [abierto, setAbierto] = useState(estadoInicial.abierto);

  useEffect(() => {
    if (!FECHA_NOVEDADES) return;

    // En la primera visita se guarda la versión actual como punto de partida
    // para no anunciar cambios que el usuario no vivió. En el resto, se marca
    // la fecha en cuanto el modal se abre para que no vuelva a aparecer.
    if (estadoInicial.primeraVisita || abierto) {
      guardarFecha(FECHA_NOVEDADES);
    }
  }, [estadoInicial.primeraVisita, abierto]);

  return {
    novedadesAbiertas: abierto,
    abrirNovedades: () => setAbierto(true),
    cerrarNovedades: () => setAbierto(false),
  };
};

export { useNovedades };
