const THEME_STORAGE_KEY = 'horario-maker:theme';

const TEMAS = [
  {
    id: 'default',
    nombre: 'Predeterminado',
    descripcion: 'El estilo neobrutalista original de Horario Maker.',
  },
  {
    id: 'minimal',
    nombre: 'Minimalista',
    descripcion: 'Estética limpia en blanco y negro inspirada en Notion.',
  },
];

// El tema "test" existió antes que el minimalista; se mantiene como alias para
// no romper el tema guardado en localStorage de quienes ya lo eligieron.
const ALIAS_TEMAS = { test: 'minimal' };

const normalizarTema = (temaId) => ALIAS_TEMAS[temaId] ?? temaId;

const aplicarTema = (temaId) => {
  const root = document.documentElement;
  const id = normalizarTema(temaId);
  if (!id || id === 'default') {
    root.removeAttribute('data-theme');
    return;
  }
  root.setAttribute('data-theme', id);
};

export { THEME_STORAGE_KEY, TEMAS, aplicarTema };
