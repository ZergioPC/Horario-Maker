import { toPng } from 'html-to-image';
import Logo from '../img/Logo.png';

const sanitizarNombreArchivo = (nombre) => {
  const limpio = nombre
    ?.trim()
    .replace(/[^\w\- ]+/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

  return limpio || 'horario';
};

const esperarSiguienteFrame = () =>
  new Promise((resolve) => requestAnimationFrame(() => resolve()));

const esperarImagenes = (raiz) =>
  Promise.all(
    Array.from(raiz.querySelectorAll('img')).map((img) => {
      if (img.complete) return Promise.resolve();

      return new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      });
    }),
  );

const crearCabeceraExportacion = ({ nombreTab, nombreApp }) => {
  const cabecera = document.createElement('div');
  cabecera.className = 'horario-export-cabecera';

  const marca = document.createElement('div');
  marca.className = 'horario-export-marca';

  const logo = document.createElement('img');
  logo.className = 'horario-logo horario-export-logo';
  logo.src = Logo;
  logo.alt = '';
  logo.setAttribute('aria-hidden', 'true');

  const nombreAplicacion = document.createElement('div');
  nombreAplicacion.className = 'horario-export-app';
  nombreAplicacion.textContent = nombreApp;

  marca.append(logo, nombreAplicacion);

  const nombreHorario = document.createElement('div');
  nombreHorario.className = 'horario-export-nombre';
  nombreHorario.textContent = nombreTab?.trim() || 'Horario';

  cabecera.append(marca, nombreHorario);
  return cabecera;
};

const exportarHorarioComoImagen = async ({ nodo, nombreTab, nombreApp = 'Horario Maker' }) => {
  if (!nodo) {
    throw new Error('No se encontró el horario para exportar.');
  }

  await document.fonts.ready;

  const fondoBody = getComputedStyle(document.body);
  const contenedor = document.createElement('div');
  contenedor.className = 'horario-export';
  contenedor.style.position = 'fixed';
  contenedor.style.left = '0';
  contenedor.style.top = '0';
  contenedor.style.padding = '24px';
  contenedor.style.backgroundColor = fondoBody.backgroundColor;
  contenedor.style.backgroundImage = fondoBody.backgroundImage;
  contenedor.style.backgroundSize = fondoBody.backgroundSize;
  contenedor.style.backgroundPosition = fondoBody.backgroundPosition;
  contenedor.style.backgroundRepeat = fondoBody.backgroundRepeat;
  contenedor.style.width = 'max-content';
  contenedor.style.opacity = '0';
  contenedor.style.pointerEvents = 'none';
  contenedor.style.zIndex = '-1';

  const clon = nodo.cloneNode(true);
  clon.querySelectorAll('.item-quitar').forEach((boton) => boton.remove());
  clon.style.width = 'max-content';
  clon.style.minWidth = '0';
  clon.style.overflow = 'visible';

  contenedor.append(crearCabeceraExportacion({ nombreTab, nombreApp }), clon);
  document.body.appendChild(contenedor);

  try {
    await esperarImagenes(contenedor);
    await esperarSiguienteFrame();
    await esperarSiguienteFrame();

    const ancho = Math.ceil(contenedor.getBoundingClientRect().width);
    const alto = Math.ceil(contenedor.getBoundingClientRect().height);
    const dataUrl = await toPng(contenedor, {
      cacheBust: true,
      pixelRatio: 2,
      width: ancho,
      height: alto,
      backgroundColor: fondoBody.backgroundColor,
      style: {
        opacity: '1',
      },
    });

    const enlace = document.createElement('a');
    enlace.download = `${sanitizarNombreArchivo(nombreTab)}.png`;
    enlace.href = dataUrl;
    enlace.click();
  } finally {
    contenedor.remove();
  }
};

export { exportarHorarioComoImagen };
