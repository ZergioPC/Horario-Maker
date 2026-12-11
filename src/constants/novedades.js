// Fecha (AAAA-MM-DD) de la última versión cuyos cambios quieres anunciar.
// Al cambiarla, el modal de novedades se mostrará una sola vez a los usuarios
// que ya hayan usado la app. Déjala vacía para no mostrar novedades.
const FECHA_NOVEDADES = '2026-12-11';

// Cambios de la nueva versión. Cada entrada es una línea del modal.
const NOVEDADES = [
  'Ahora se pueden matricular materias desde las 6:00.',
  'Ahora se pueden editar las materias después de creadas.',
  'Se agregan los créditos que vale cada materia y un contador global de créditos totales.',
  'Se agrega un panel que muestra los cambios nuevos.',
  'En github hay instrucciones para agregar tu propio tema',
  'Ahora puedes ver las horas en formato de 12 o 24 horas desde Ajustes (por defecto 12 horas).'
];

const NOVEDADES_STORAGE_KEY = 'horario-maker:novedades-fecha';

export { FECHA_NOVEDADES, NOVEDADES, NOVEDADES_STORAGE_KEY };
