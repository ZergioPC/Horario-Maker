import { TEMAS } from '../../constants/themes';
import { HorarioLogo } from '../HorarioLogo';

const ESTILOS_TEMA = {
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

const HorarioThemePicker = ({ onSeleccionar }) => {
  return (
    <div className="theme-picker">
      <div className="theme-picker-card">
        <div className="theme-picker-marca">
          <HorarioLogo className="theme-picker-logo" />
          <p className="theme-picker-app">Horario Maker</p>
          <p className="theme-picker-autor">por Sergio Palacios</p>
        </div>

        <div className="theme-picker-panel">
          <p className="theme-picker-panel-titulo">Selecciona un tema</p>
          <div className="theme-picker-opciones">
            {TEMAS.map((tema) => (
              <button
                key={tema.id}
                type="button"
                className="theme-picker-opcion"
                style={ESTILOS_TEMA[tema.id] ?? ESTILOS_TEMA.default}
                onClick={() => onSeleccionar(tema.id)}
              >
                <span className="theme-picker-nombre">{tema.nombre}</span>
              </button>
            ))}
          </div>
        </div>

        <p className="theme-picker-aviso">
          Puede modificarse desde ajustes (lo que se implementará en el futuro).
        </p>
      </div>
    </div>
  );
};

export { HorarioThemePicker };
