import React from "react";

const HorarioSelectorColor = ({ colores, valor, onChange })=>{
  return (
    <div className="selector-color">
      {colores.map((color) => (
        <label
          key={color.id}
          className={`opcion-color${valor === color.id ? " seleccionado" : ""}`}
          title={color.nombre}
        >
          <input
            type="radio"
            name="color-materia"
            value={color.id}
            checked={valor === color.id}
            onChange={()=>onChange(color.id)}
          />
          <span
            className="muestra-color"
            style={{ backgroundColor: color.valor }}
            aria-hidden="true"
          />
          <span className="nombre-color">{color.nombre}</span>
        </label>
      ))}
    </div>
  );
}

export { HorarioSelectorColor };
