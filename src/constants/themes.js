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
    estilo: 'minimal',
  },
  {
    id: 'nocturno',
    nombre: 'Nocturno',
    descripcion: 'Modo oscuro del estilo minimalista, con contraste suave.',
    estilo: 'minimal',
  },
];

// El tema "test" existió antes que el minimalista; se mantiene como alias para
// no romper el tema guardado en localStorage de quienes ya lo eligieron.
const ALIAS_TEMAS = { test: 'minimal' };

const normalizarTema = (temaId) => ALIAS_TEMAS[temaId] ?? temaId;

const aplicarTema = (temaId) => {
  const root = document.documentElement;
  const id = normalizarTema(temaId);
  const tema = TEMAS.find((t) => t.id === id);

  if (!id || id === 'default' || !tema) {
    root.removeAttribute('data-theme');
    root.removeAttribute('data-estilo');
    return;
  }

  root.setAttribute('data-theme', id);
  if (tema.estilo) root.setAttribute('data-estilo', tema.estilo);
  else root.removeAttribute('data-estilo');
};

export { THEME_STORAGE_KEY, TEMAS, aplicarTema };
