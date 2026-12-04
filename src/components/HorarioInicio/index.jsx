import { useState } from 'react';

import { HorarioLogo } from '../HorarioLogo';
import { HorarioModal } from '../HorarioModal';
import { HorarioImportar } from '../HorarioImportar';
import { HorarioThemeSelector } from '../HorarioThemeSelector';

const IconoTema = ()=>(
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
  </svg>
);

const IconoImportar = ()=>(
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M12 4v10" />
    <path d="m7 9 5 5 5-5" />
    <path d="M4 19h16" />
  </svg>
);

const IconoFlecha = ()=>(
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const HorarioInicio = ({ tema, onCambiarTema, onComenzar, onImportarMaterias })=>{
  const [modalTema, setModalTema] = useState(false);
  const [modalImportar, setModalImportar] = useState(false);

  return (
    <div className="inicio">
      <div className="inicio-card">
        <div className="inicio-marca">
          <HorarioLogo className="inicio-logo" />
          <p className="inicio-app">Horario Maker</p>
          <p className="inicio-autor">por Sergio Palacios</p>
          <p className="inicio-lema">
            Organiza tus materias y arma tu horario en minutos.
          </p>
        </div>

        <div className="inicio-acciones">
          <button
            type="button"
            className="inicio-boton inicio-boton-principal"
            onClick={onComenzar}
          >
            <span className="inicio-boton-texto">
              <span className="inicio-boton-titulo">Comenzar</span>
              <span className="inicio-boton-descripcion">
                Abre tu horario y empieza a organizar tus materias
              </span>
            </span>
            <span className="inicio-boton-flecha">
              <IconoFlecha />
            </span>
          </button>

          <button
            type="button"
            className="inicio-boton"
            onClick={()=>setModalTema(true)}
          >
            <span className="inicio-boton-icono">
              <IconoTema />
            </span>
            <span className="inicio-boton-texto">
              <span className="inicio-boton-titulo">Seleccionar tema</span>
              <span className="inicio-boton-descripcion">
                Elige el aspecto que prefieras
              </span>
            </span>
          </button>

          <button
            type="button"
            className="inicio-boton"
            onClick={()=>setModalImportar(true)}
          >
            <span className="inicio-boton-icono">
              <IconoImportar />
            </span>
            <span className="inicio-boton-texto">
              <span className="inicio-boton-titulo">Importar materias</span>
              <span className="inicio-boton-descripcion">
                Añádelas desde un archivo JSON
              </span>
            </span>
          </button>
        </div>

        <p className="inicio-aviso">
          Podrás cambiar el tema y las materias en cualquier momento desde Ajustes.
        </p>
      </div>

      <HorarioModal
        abierto={modalTema}
        onCerrar={()=>setModalTema(false)}
        titulo="Seleccionar tema"
      >
        <p className="ajustes-seccion-descripcion">
          Elige la apariencia de la aplicación. El cambio se aplica al instante.
        </p>
        <HorarioThemeSelector
          temaActivo={tema}
          onSeleccionar={onCambiarTema}
        />
        <button
          type="button"
          onClick={()=>setModalTema(false)}
        >Listo</button>
      </HorarioModal>

      <HorarioModal
        abierto={modalImportar}
        onCerrar={()=>setModalImportar(false)}
        titulo="Importar materias"
      >
        <HorarioImportar onImportar={onImportarMaterias} />
      </HorarioModal>
    </div>
  );
};

export { HorarioInicio };
