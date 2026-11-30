// Las materias guardan un id de color (no un valor hexadecimal) para que un tema
// futuro pueda cambiar la paleta sin migrar los datos ya guardados en localStorage.
const PALETA_PREDETERMINADA = {
  id: "predeterminada",
  nombre: "Predeterminada",
  colores: [
    { id: "azul", nombre: "Azul", valor: "#2f6fed" },
    { id: "cielo", nombre: "Cielo", valor: "#0284c7" },
    { id: "turquesa", nombre: "Turquesa", valor: "#0d9488" },
    { id: "verde", nombre: "Verde", valor: "#2e9e5b" },
    { id: "oliva", nombre: "Oliva", valor: "#65a30d" },
    { id: "ambar", nombre: "Ámbar", valor: "#b45309" },
    { id: "naranja", nombre: "Naranja", valor: "#ea580c" },
    { id: "rojo", nombre: "Rojo", valor: "#dc2626" },
    { id: "rosa", nombre: "Rosa", valor: "#db2777" },
    { id: "morado", nombre: "Morado", valor: "#7c3aed" },
    { id: "indigo", nombre: "Índigo", valor: "#4f46e5" },
    { id: "pizarra", nombre: "Pizarra", valor: "#52606d" },
  ],
};

// Registro de paletas disponibles. Los temas personalizados podrán añadirse aquí
// (o cargarse desde los ajustes) y activarse cambiando PALETA_ACTIVA_ID.
const PALETAS = {
  [PALETA_PREDETERMINADA.id]: PALETA_PREDETERMINADA,
};

const PALETA_ACTIVA_ID = PALETA_PREDETERMINADA.id;
const COLOR_PREDETERMINADO_ID = PALETA_PREDETERMINADA.colores[0].id;

const getPaleta = (id = PALETA_ACTIVA_ID) => PALETAS[id] ?? PALETA_PREDETERMINADA;

const getColorPaleta = (paleta, colorId) =>
  paleta.colores.find((color) => color.id === colorId) ?? paleta.colores[0];

export {
  COLOR_PREDETERMINADO_ID,
  PALETA_ACTIVA_ID,
  PALETA_PREDETERMINADA,
  PALETAS,
  getColorPaleta,
  getPaleta,
};
