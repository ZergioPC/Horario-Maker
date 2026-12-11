import React from "react";

import { TEMAS, normalizarTema } from "../../constants/themes";
import { HorarioModal } from "../HorarioModal";

const HorarioAjustes = ({ abierto, onCerrar, tema, onCambiarTema, formato12, onCambiarFormato12, onImportar })=>{
  const temaActual = normalizarTema(tema) ?? "default";

  return (
    <HorarioModal
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Ajustes"
    >
      <section className="ajustes-seccion">
        <h3 className="ajustes-seccion-titulo">Tema</h3>
        <p className="ajustes-seccion-descripcion">
          Elige la apariencia de la aplicación. El cambio se aplica al instante.
        </p>
        <select
          className="ajustes-select"
          value={temaActual}
          onChange={(evento)=>onCambiarTema(evento.target.value)}
          aria-label="Tema de la aplicación"
        >
          {TEMAS.map((opcion) => (
            <option key={opcion.id} value={opcion.id}>
              {opcion.nombre}
            </option>
          ))}
        </select>
      </section>

      <section className="ajustes-seccion">
        <h3 className="ajustes-seccion-titulo">Formato de hora</h3>
        <p className="ajustes-seccion-descripcion">
          Elige cómo se muestran las horas en el horario.
        </p>
        <label className="ajustes-opcion">
          <input
            type="checkbox"
            checked={formato12}
            onChange={(evento)=>onCambiarFormato12(evento.target.checked)}
          />
          Usar formato de 12 horas
        </label>
      </section>

      <section className="ajustes-seccion">
        <h3 className="ajustes-seccion-titulo">Materias</h3>
        <p className="ajustes-seccion-descripcion">
          Añade varias materias a la lista desde un archivo JSON. Podrás
          llevarlas al tablero cuando quieras.
        </p>
        <button
          type="button"
          className="ajustes-boton"
          onClick={onImportar}
        >Importar materias…</button>
      </section>
    </HorarioModal>
  );
}

export { HorarioAjustes };
