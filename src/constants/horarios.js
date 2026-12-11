const DIAS = ['LU', 'MA', 'MI', 'JU', 'VI', 'SA'];

const NOMBRES_DIAS = {
  LU: 'Lunes',
  MA: 'Martes',
  MI: 'Miércoles',
  JU: 'Jueves',
  VI: 'Viernes',
  SA: 'Sábado',
};

const HORAS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];

const FORMATO_HORA_STORAGE_KEY = 'horario-maker:formato-hora';

const cellKey = (dia, hora) => `${dia}-${hora}`;

const parseCellKey = (clave) => {
  const [dia, hora] = clave.split('-');
  return { dia, hora: Number(hora) };
};

const formatearHora = (hora, formato12 = true) => {
  if (!formato12) return `${hora}:00`;
  const periodo = hora >= 12 ? 'PM' : 'AM';
  const hora12 = hora % 12 === 0 ? 12 : hora % 12;
  return `${hora12}:00 ${periodo}`;
};

export { DIAS, NOMBRES_DIAS, HORAS, FORMATO_HORA_STORAGE_KEY, cellKey, parseCellKey, formatearHora };
