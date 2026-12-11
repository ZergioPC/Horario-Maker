import React, { forwardRef } from "react";

import {
  DIAS,
  HORAS,
  NOMBRES_DIAS,
  cellKey,
  formatearHora,
} from "../../constants/horarios";
import { usePaleta } from "../../hooks/usePaleta";
import { HorarioItem } from "../HorarioItem";

const HorarioTable = forwardRef(({ conflictos, onQuitar, formato12 = true }, ref)=>{
  const { getColor } = usePaleta();

  return (
    <div className="tabla-scroll">
    <table className="tabla-horario" ref={ref}>
      <thead>
        <tr>
          <th className="celda-hora">Hora</th>
          {DIAS.map((dia) => (
            <th key={dia}>{NOMBRES_DIAS[dia]}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {HORAS.map((hora) => (
          <tr key={hora}>
            <th className="celda-hora">{formatearHora(hora, formato12)}</th>
            {DIAS.map((dia) => {
              const clave = cellKey(dia, hora);
              const celdas = conflictos.get(clave) ?? [];
              const enConflicto = celdas.length > 1;
              return (
                <td key={clave} className={`celda-horario${enConflicto ? " conflicto" : ""}`}>
                  {celdas.map((materia) => (
                    <HorarioItem
                      key={materia.id}
                      materia={materia.nombre}
                      curso={materia.grupo}
                      color={getColor(materia.colorId).valor}
                      conflicto={enConflicto}
                      onQuitar={()=>onQuitar(materia.id)}
                    />
                  ))}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
});

HorarioTable.displayName = "HorarioTable";

export { HorarioTable };
