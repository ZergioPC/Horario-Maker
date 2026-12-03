import React from "react";

import { TEMAS, normalizarTema } from "../../constants/themes";
import { HorarioModal } from "../HorarioModal";

const HorarioAjustes = ({ abierto, onCerrar, tema, onCambiarTema })=>{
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
    </HorarioModal>
  );
}

export { HorarioAjustes };
