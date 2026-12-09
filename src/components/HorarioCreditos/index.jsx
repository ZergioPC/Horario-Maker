import React from "react";

// Etiqueta compacta con el total de créditos del horario activo. La letra "C"
// se coloca en la esquina inferior derecha del número mediante CSS.
const HorarioCreditos = ({ creditos = 0 })=>{
  return (
    <span
      className="creditos-total"
      title="Créditos totales"
      aria-label={`Créditos totales: ${creditos}`}
    >
      <span className="creditos-total-numero" aria-hidden="true">{creditos}</span>
      <span className="creditos-total-unidad" aria-hidden="true">C</span>
    </span>
  );
}

export { HorarioCreditos };
