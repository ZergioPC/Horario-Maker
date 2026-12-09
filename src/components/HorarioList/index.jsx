import React, { useState } from "react";

import { COLOR_PREDETERMINADO_ID } from "../../constants/paletas";
import { usePaleta } from "../../hooks/usePaleta";
import { validateMateria, CREDITOS_MIN, CREDITOS_MAX } from "../../utils/horarios";
import { HorarioModal } from "../HorarioModal";
import { HorarioSelectorColor } from "../HorarioSelectorColor";

const HorarioList = ({ materias, idsEnTablero, onToggle, onEditar, onEliminar })=>{
  const { paleta, getColor } = usePaleta();
  const [materiaEditando, setMateriaEditando] = useState(null);
  const [nombre, setNombre] = useState("");
  const [grupo, setGrupo] = useState("");
  const [creditos, setCreditos] = useState("0");
  const [colorId, setColorId] = useState(COLOR_PREDETERMINADO_ID);
  const [errores, setErrores] = useState({});

  const abrirEdicion = (materia)=>{
    setMateriaEditando(materia);
    setNombre(materia.nombre);
    setGrupo(materia.grupo);
    setCreditos(String(materia.creditos ?? 0));
    setColorId(materia.colorId ?? COLOR_PREDETERMINADO_ID);
    setErrores({});
  };

  const cerrarEdicion = ()=> setMateriaEditando(null);

  const handleSubmit = (evento)=>{
    evento.preventDefault();
    const errs = validateMateria({ nombre, grupo, creditos, horas: materiaEditando.horas });
    setErrores(errs);
    if (Object.keys(errs).length > 0) return;

    onEditar(materiaEditando.id, {
      nombre: nombre.trim(),
      grupo: grupo.trim(),
      creditos: Number(creditos),
      colorId,
    });
    cerrarEdicion();
  };

  const handleDescartar = ()=>{
    if (confirm("¿Descartar los cambios?")) cerrarEdicion();
  };

  const handleEliminar = ()=>{
    if (!confirm(`¿Eliminar ${materiaEditando.nombre}-${materiaEditando.grupo}?`)) return;
    onEliminar(materiaEditando.id);
    cerrarEdicion();
  };

  return (
    <>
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
                  className="item-menu"
                  onClick={()=>abrirEdicion(materia)}
                  aria-label={`Editar ${materia.nombre}`}
                  title={`Editar ${materia.nombre}`}
                >
                  <span aria-hidden="true">⋮</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <HorarioModal
        abierto={Boolean(materiaEditando)}
        onCerrar={cerrarEdicion}
        titulo="Editar materia"
      >
        {materiaEditando && (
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

            <p className="aviso-horas">
              No se pueden editar las horas, se debe crear otra materia.
            </p>

            <div className="acciones-edicion">
              <button type="submit" className="btn-editar-aceptar">Aceptar</button>
              <button type="button" className="btn-editar-descartar" onClick={handleDescartar}>
                Descartar cambios
              </button>
              <button type="button" className="btn-editar-borrar" onClick={handleEliminar}>
                Borrar materia
              </button>
            </div>
          </form>
        )}
      </HorarioModal>
    </>
  );
}

export { HorarioList };
