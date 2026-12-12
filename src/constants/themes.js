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
    nombre: 'Neobrutalismo dia',
    descripcion: 'El estilo neobrutalista original de Horario Maker.',
  },
  {
    id: 'neobrutalismo-noche',
    nombre: 'Neobrutalismo noche',
    descripcion: 'Neobrutalismo de bloques duros y colores vivos sobre fondo oscuro.',
    estilo: 'neobrutalismo',
  },
  {
    id: 'vaporwave',
    nombre: 'Vaporwave',
    descripcion: 'Rosa y azul de los 70s/80s con estética de ventanas de Windows 95.',
    estilo: 'vaporwave',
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
  'neobrutalismo-noche': {
    '--tema-fondo': '#0f0f12',
    '--tema-superficie': '#1a1a1f',
    '--tema-texto': '#f4efe3',
    '--tema-borde': '#f4efe3',
    '--tema-primario': '#ffd93d',
    '--tema-primario-texto': '#101012',
    '--tema-acento': '#ff5c8a',
    '--tema-sombra': '4px 4px 0 #f4efe3',
    '--tema-sombra-hover': '6px 6px 0 #f4efe3',
    '--tema-sombra-activo': '1px 1px 0 #f4efe3',
    '--tema-hover': 'translate(-2px, -2px)',
    '--tema-activo': 'translate(2px, 2px)',
    '--tema-nombre-fondo': '#ffd93d',
    '--tema-nombre-borde-ancho': '2px',
    '--tema-texto-transform': 'uppercase',
    '--tema-fuente': '"Archivo Black", "Space Grotesk", system-ui, sans-serif',
  },
  vaporwave: {
    '--tema-fondo': '#3f8fd4',
    '--tema-superficie': '#f4eaf6',
    '--tema-texto': '#1f1642',
    '--tema-borde': '#3a2a66',
    '--tema-borde-ancho': '2px',
    '--tema-radio': '0px',
    '--tema-primario': '#ffb8de',
    '--tema-primario-texto': '#ffffff',
    '--tema-acento': '#00aee8',
    '--tema-sombra': '3px 3px 0 rgba(31, 22, 66, 0.45)',
    '--tema-sombra-hover': '4px 4px 0 rgba(31, 22, 66, 0.5)',
    '--tema-sombra-activo': '1px 1px 0 rgba(31, 22, 66, 0.45)',
    '--tema-hover': 'translate(-1px, -1px)',
    '--tema-activo': 'translate(1px, 1px)',
    '--tema-nombre-fondo': 'linear-gradient(90deg, #1f4fa3 0%, #3fa9df 42%, #ff7fc5 100%)',
    '--tema-nombre-borde-ancho': '0px',
    '--tema-texto-transform': 'none',
    '--tema-fuente': '"Tahoma", "MS Sans Serif", "Segoe UI", sans-serif',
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
