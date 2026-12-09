import React from "react";

import { FECHA_NOVEDADES, NOVEDADES } from "../../constants/novedades";
import { HorarioModal } from "../HorarioModal";

const formatearFecha = (fecha) => {
  const [anio, mes, dia] = fecha.split("-");
  return `${dia}/${mes}/${anio}`;
};

const HorarioNovedades = ({ abierto, onCerrar })=>{
  return (
    <HorarioModal
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Novedades"
    >
      {FECHA_NOVEDADES && (
        <p className="novedades-fecha">
          Actualización del {formatearFecha(FECHA_NOVEDADES)}
        </p>
      )}
      <ul className="novedades-lista">
        {NOVEDADES.map((novedad, indice)=>{
          return <li key={indice}>{novedad}</li>;
        })}
      </ul>
    </HorarioModal>
  );
}

export { HorarioNovedades };
