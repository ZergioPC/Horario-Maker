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
  test: {
    '--tema-fondo': '#1a1b2e',
    '--tema-superficie': '#252740',
    '--tema-texto': '#f0f0f5',
    '--tema-borde': '#8b8cf8',
    '--tema-primario': '#8b8cf8',
    '--tema-primario-texto': '#111111',
    '--tema-acento': '#5ad4e6',
    '--tema-sombra': '4px 4px 0 rgba(139, 140, 248, 0.45)',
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
