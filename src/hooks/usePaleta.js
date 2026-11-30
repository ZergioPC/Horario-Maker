import { useMemo } from "react";

import {
  PALETA_ACTIVA_ID,
  getColorPaleta,
  getPaleta,
} from "../constants/paletas";

// Punto único de acceso a la paleta activa. Cuando existan temas personalizados,
// este hook podrá leer el tema elegido desde Ajustes o localStorage.
const usePaleta = () => {
  const paleta = useMemo(() => getPaleta(PALETA_ACTIVA_ID), []);

  const getColor = (colorId) => getColorPaleta(paleta, colorId);

  return { paleta, getColor };
};

export { usePaleta };
