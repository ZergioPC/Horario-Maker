const THEME_STORAGE_KEY = 'horario-maker:theme';

const TEMAS = [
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
  {
    id: 'default',
    nombre: 'Neobrutalismo',
    descripcion: 'El estilo neobrutalista original de Horario Maker.',
  }
];

// Variables CSS que vista previa de cada tema. Se aplican en línea sobre el
// botón del selector para mostrar sus colores sin activar el tema.
const ESTILOS_VISTA_TEMA = {
  default: {
    '--tema-fondo': '#f2eee2',
    '--tema-superficie': '#fffdf7',
    '--tema-texto': '#111111',
    '--tema-borde': '#111111',
    '--tema-primario': '#ffd93d',
    '--tema-primario-texto': '#111111',
    '--tema-acento': '#57ccdf',
    '--tema-sombra': '4px 4px 0 #111111',
  },
  minimal: {
    '--tema-fondo': '#ffffff',
    '--tema-superficie': '#ffffff',
    '--tema-texto': '#191919',
    '--tema-borde': '#e6e6e3',
    '--tema-borde-ancho': '1px',
    '--tema-radio': '8px',
    '--tema-primario': '#f7f7f5',
    '--tema-primario-texto': '#191919',
    '--tema-acento': '#191919',
    '--tema-sombra': 'none',
    '--tema-sombra-hover': '0 0 0 1px #191919',
    '--tema-sombra-activo': 'none',
    '--tema-hover': 'none',
    '--tema-activo': 'none',
    '--tema-nombre-fondo': 'transparent',
    '--tema-nombre-borde-ancho': '0px',
    '--tema-texto-transform': 'none',
    '--tema-fuente':
      'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  },
  nocturno: {
    '--tema-fondo': '#191919',
    '--tema-superficie': '#1e1e1e',
    '--tema-texto': '#e6e6e4',
    '--tema-borde': '#2f2f2f',
    '--tema-borde-ancho': '1px',
    '--tema-radio': '8px',
    '--tema-primario': '#202020',
    '--tema-primario-texto': '#e6e6e4',
    '--tema-acento': '#e6e6e4',
    '--tema-sombra': 'none',
    '--tema-sombra-hover': '0 0 0 1px #e6e6e4',
    '--tema-sombra-activo': 'none',
    '--tema-hover': 'none',
    '--tema-activo': 'none',
    '--tema-nombre-fondo': 'transparent',
    '--tema-nombre-borde-ancho': '0px',
    '--tema-texto-transform': 'none',
    '--tema-fuente':
      'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
  },
};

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

export { THEME_STORAGE_KEY, TEMAS, ESTILOS_VISTA_TEMA, normalizarTema, aplicarTema };
