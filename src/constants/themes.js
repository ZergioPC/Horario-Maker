const THEME_STORAGE_KEY = 'horario-maker:theme';

const TEMAS = [
  {
    id: 'default',
    nombre: 'Predeterminado',
    descripcion: 'El estilo neobrutalista original de Horario Maker.',
  },
  {
    id: 'test',
    nombre: 'Tema de prueba',
    descripcion: 'Tema alternativo para probar el sistema de temas.',
  },
];

const aplicarTema = (temaId) => {
  const root = document.documentElement;
  if (!temaId || temaId === 'default') {
    root.removeAttribute('data-theme');
    return;
  }
  root.setAttribute('data-theme', temaId);
};

export { THEME_STORAGE_KEY, TEMAS, aplicarTema };
