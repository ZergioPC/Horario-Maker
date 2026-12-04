import { HorarioLogo } from '../HorarioLogo';

const HorarioHeader = ({ onAbout, onAjustes, onDescargar, descargando })=>{
  return (
    <header>
      <HorarioLogo className="header-logo" />
      <div className="header-botones">
        <button
          type="button"
          className="header-icono"
          onClick={onDescargar}
          disabled={descargando}
          aria-label="Descargar horario como imagen"
          title="Descargar horario como imagen"
        >↓</button>
        <button
          type="button"
          className="header-icono"
          onClick={onAbout}
          aria-label="Acerca de este proyecto"
        >?</button>
        <button
          type="button"
          className="header-icono"
          onClick={onAjustes}
          aria-label="Ajustes"
        >⚙</button>
      </div>
    </header>
  );
}

export { HorarioHeader };