import React from "react";

import { usePaleta } from "../../hooks/usePaleta";

const HorarioList = ({ materias, idsEnTablero, onToggle, onEliminar })=>{
  const { getColor } = usePaleta();

  return (
    <ul className="lista-materias">
      {materias.map((materia) => {
        const enTablero = idsEnTablero.includes(materia.id);
        const color = getColor(materia.colorId);
        return (
          <li key={materia.id}>
            <div className="fila-materia">
              <button
                type="button"
                className={`item-materia${enTablero ? " en-tablero" : ""}`}
                onClick={()=>onToggle(materia.id)}
                disabled={enTablero}
                title={enTablero ? "Ya está en el tablero" : "Añadir al tablero"}
              >
                <span className="item-nombre">
                  <span
                    className="item-color"
                    style={{ backgroundColor: color.valor }}
                    aria-hidden="true"
                  />
                  {materia.nombre}
                </span>
                <span className="item-grupo">{materia.grupo}</span>
              </button>
              <button
                type="button"
                className="item-borrar"
                onClick={()=>onEliminar(materia.id)}
                aria-label={`Eliminar ${materia.nombre}`}
              >✕</button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export { HorarioList };
