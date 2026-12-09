import React, { useMemo, useState } from "react";

import {
  leerArchivoJSON,
  parsearMateriasJSON,
} from "../../utils/importarMaterias";

const pluralizar = (cantidad, singular, plural) =>
  cantidad === 1 ? singular : plural;

const HorarioImportar = ({ onImportar })=>{
  const [texto, setTexto] = useState("");
  const [nombreArchivo, setNombreArchivo] = useState("");
  const [errorArchivo, setErrorArchivo] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const resultado = useMemo(
    () => (texto.trim() ? parsearMateriasJSON(texto) : null),
    [texto]
  );

  const limpiarMensajes = ()=>{
    setErrorArchivo("");
    setMensajeExito("");
  }

  const handleArchivo = async (evento)=>{
    const archivo = evento.target.files?.[0];
    evento.target.value = "";
    if (!archivo) return;

    limpiarMensajes();
    try {
      const contenido = await leerArchivoJSON(archivo);
      setNombreArchivo(archivo.name);
      setTexto(contenido);
    } catch (error) {
      setNombreArchivo("");
      setTexto("");
      setErrorArchivo(error.message);
    }
  }

  const handleTexto = (evento)=>{
    setNombreArchivo("");
    limpiarMensajes();
    setTexto(evento.target.value);
  }

  const handleSubmit = (evento)=>{
    evento.preventDefault();
    if (!resultado || resultado.materias.length === 0) return;

    const { importadas, duplicadas } = onImportar(resultado.materias);
    const partes = [];

    if (importadas === 0) {
      partes.push("No se importó ninguna materia nueva.");
    } else {
      partes.push(
        `Se ${importadas === 1 ? "importó" : "importaron"} ${importadas} ${pluralizar(importadas, "materia", "materias")}.`
      );
    }

    if (duplicadas > 0) {
      partes.push(
        `${duplicadas} ${pluralizar(duplicadas, "duplicada omitida", "duplicadas omitidas")}.`
      );
    }

    setMensajeExito(partes.join(" "));
    setTexto("");
    setNombreArchivo("");
  }

  const cantidadValida = resultado?.materias.length ?? 0;
  const errores = resultado?.errores ?? [];
  const advertencias = resultado?.advertencias ?? [];
  const autorrellenos = resultado?.autorrellenos ?? [];

  return (
    <form className="importar" onSubmit={handleSubmit}>
      <p className="importar-ayuda">
        Añade materias desde un archivo JSON o pegando su contenido. Las
        materias válidas se agregan a la lista; después puedes pasarlas al
        tablero cuando quieras.
      </p>

      <div className="importar-enlaces">
        <a
          className="importar-enlace"
          href={`${import.meta.env.BASE_URL}docs/importar-materias.html`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver instrucciones
        </a>
        <a
          className="importar-enlace"
          href={`${import.meta.env.BASE_URL}ejemplo-materias.json`}
          download="ejemplo-materias.json"
        >
          Descargar ejemplo
        </a>
      </div>

      <div className="importar-archivo">
        <input
          id="importar-archivo"
          type="file"
          accept=".json,application/json"
          onChange={handleArchivo}
        />
        <label htmlFor="importar-archivo">Elegir archivo JSON</label>
        {nombreArchivo && (
          <span className="importar-nombre">{nombreArchivo}</span>
        )}
      </div>

      {errorArchivo && <span className="error">{errorArchivo}</span>}

      <div className="campo">
        <label>
          <span>O pega el JSON aquí</span>
          <textarea
            value={texto}
            onChange={handleTexto}
            rows={8}
            spellCheck={false}
            placeholder={'{\n  "materias": [ ... ]\n}'}
          />
        </label>
      </div>

      {resultado && (
        <section className="importar-resultado">
          <p className="importar-resumen">
            {cantidadValida}{" "}
            {pluralizar(cantidadValida, "materia válida", "materias válidas")}
            {errores.length > 0
              ? ` y ${errores.length} ${pluralizar(errores.length, "error", "errores")}`
              : ""}
            .
          </p>

          {errores.length > 0 && (
            <div className="importar-bloque importar-bloque-error">
              <p className="importar-bloque-titulo">Errores</p>
              <ul className="importar-lista">
                {errores.map((error, posicion) => (
                  <li key={`${error.indice}-${error.campo}-${posicion}`}>
                    {error.indice !== null && `Materia ${error.indice + 1} · `}
                    <strong>{error.campo}</strong>: {error.mensaje}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {autorrellenos.length > 0 && (
            <div
              className="importar-bloque importar-bloque-autorelleno"
              role="alert"
            >
              <p className="importar-bloque-titulo">Datos autorrellenados</p>
              <ul className="importar-lista">
                {autorrellenos.map((aviso, posicion) => (
                  <li key={`${aviso}-${posicion}`}>{aviso}</li>
                ))}
              </ul>
            </div>
          )}

          {advertencias.length > 0 && (
            <div className="importar-bloque importar-bloque-aviso">
              <p className="importar-bloque-titulo">Avisos</p>
              <ul className="importar-lista">
                {advertencias.map((aviso, posicion) => (
                  <li key={`${aviso}-${posicion}`}>{aviso}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {mensajeExito && (
        <p className="importar-exito" role="status">
          {mensajeExito}
        </p>
      )}

      <button type="submit" disabled={cantidadValida === 0}>
        {cantidadValida > 0
          ? `Importar ${cantidadValida} ${pluralizar(cantidadValida, "materia", "materias")}`
          : "Importar materias"}
      </button>
    </form>
  );
}

export { HorarioImportar };
