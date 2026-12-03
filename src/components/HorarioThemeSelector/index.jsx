import { TEMAS, ESTILOS_VISTA_TEMA, normalizarTema } from '../../constants/themes';

const HorarioThemeSelector = ({ temaActivo, onSeleccionar }) => {
  const temaNormalizado = normalizarTema(temaActivo);

  return (
    <div className="theme-picker-opciones">
      {TEMAS.map((tema) => {
        const activo = temaNormalizado === tema.id;
        return (
          <button
            key={tema.id}
            type="button"
            className="theme-picker-opcion"
            style={ESTILOS_VISTA_TEMA[tema.id] ?? ESTILOS_VISTA_TEMA.default}
            onClick={() => onSeleccionar(tema.id)}
            aria-pressed={activo}
            title={tema.descripcion}
          >
            <span className="theme-picker-nombre">{tema.nombre}</span>
            {activo && <span className="theme-picker-actual">Actual</span>}
          </button>
        );
      })}
    </div>
  );
};

export { HorarioThemeSelector };
