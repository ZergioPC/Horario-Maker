import { HorarioLogo } from '../HorarioLogo';
import { HorarioThemeSelector } from '../HorarioThemeSelector';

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
          <HorarioThemeSelector onSeleccionar={onSeleccionar} />
        </div>

        <p className="theme-picker-aviso">
          Puede cambiarse en cualquier momento desde Ajustes.
        </p>
      </div>
    </div>
  );
};

export { HorarioThemePicker };
