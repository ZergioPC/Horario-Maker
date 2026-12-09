import React, { useState } from "react";

import {
  DIAS,
  HORAS,
  NOMBRES_DIAS,
  cellKey,
  parseCellKey,
} from "../../constants/horarios";
import { COLOR_PREDETERMINADO_ID } from "../../constants/paletas";
import { usePaleta } from "../../hooks/usePaleta";
import { validateMateria, CREDITOS_MIN, CREDITOS_MAX } from "../../utils/horarios";
import { HorarioSelectorColor } from "../HorarioSelectorColor";

const HorarioFormMat = ({ onCrearMateria })=>{
  const { paleta } = usePaleta();
  const [nombre, setNombre] = useState("");
  const [grupo, setGrupo] = useState("");
  const [creditos, setCreditos] = useState("0");
  const [colorId, setColorId] = useState(COLOR_PREDETERMINADO_ID);
  const [seleccionadas, setSeleccionadas] = useState(() => new Set());
  const [errores, setErrores] = useState({});

  const handleToggle = (clave)=>{
    setSeleccionadas((prev) => {
      const next = new Set(prev);
      if (next.has(clave)) next.delete(clave);
      else next.add(clave);
      return next;
    });
  }

  const handleSubmit = (evento)=>{
    evento.preventDefault();
    const horas = [...seleccionadas]
      .map(parseCellKey)
      .sort((a, b) => DIAS.indexOf(a.dia) - DIAS.indexOf(b.dia) || a.hora - b.hora);
    const errs = validateMateria({ nombre, grupo, creditos, horas });
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;
    onCrearMateria({
      nombre: nombre.trim(),
      grupo: grupo.trim(),
      horas,
      creditos: Number(creditos),
      colorId,
    });
    setNombre("");
    setGrupo("");
    setCreditos("0");
    setColorId(COLOR_PREDETERMINADO_ID);
    setSeleccionadas(new Set());
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="campo">
        <label>
          <span>Materia</span>
          <input
            type="text"
            value={nombre}
            onChange={(e)=>setNombre(e.target.value)}
          />
        </label>
        {errores.nombre && <span className="error">{errores.nombre}</span>}
      </div>

      <div className="campo">
        <label>
          <span>Grupo</span>
          <input
            type="text"
            value={grupo}
            onChange={(e)=>setGrupo(e.target.value)}
          />
        </label>
        {errores.grupo && <span className="error">{errores.grupo}</span>}
      </div>

      <div className="campo">
        <label>
          <span>Créditos</span>
          <input
            type="number"
            min={CREDITOS_MIN}
            max={CREDITOS_MAX}
            step={1}
            value={creditos}
            onChange={(e)=>setCreditos(e.target.value)}
          />
        </label>
        {errores.creditos && <span className="error">{errores.creditos}</span>}
      </div>

      <fieldset className="campo-color">
        <legend>Color</legend>
        <HorarioSelectorColor
          colores={paleta.colores}
          valor={colorId}
          onChange={setColorId}
        />
      </fieldset>

      <fieldset>
        <legend>Horas</legend>
        <div className="matriz-scroll">
          <table className="matriz">
          <thead>
            <tr>
              <th>Hora</th>
              {DIAS.map((dia) => (
                <th key={dia}>{NOMBRES_DIAS[dia]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HORAS.map((hora) => (
              <tr key={hora}>
                <th>{hora}:00</th>
                {DIAS.map((dia) => {
                  const clave = cellKey(dia, hora);
                  return (
                    <td key={clave}>
                      <label className="casilla">
                        <input
                          type="checkbox"
                          checked={seleccionadas.has(clave)}
                          onChange={()=>handleToggle(clave)}
                        />
                      </label>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        {errores.horas && <span className="error">{errores.horas}</span>}
      </fieldset>

      <button type="submit">Guardar materia</button>
    </form>
  );
}

export { HorarioFormMat };
