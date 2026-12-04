import React from "react";

import { HorarioModal } from "../HorarioModal";
import iconGithub from "../../img/GitHub_Invertocat_Black_Clearspace.svg";
import iconKofi from "../../img/support_me_on_kofi_badge_red.png";

const HorarioAbout = ({ abierto, onCerrar })=>{
  return (
    <HorarioModal
      abierto={abierto}
      onCerrar={onCerrar}
      titulo="Acerca de"
    >
      <div className="about-descripcion">
        <h1>Horario Maker</h1>
        <p>Hecho por Sergio Palacios para facilitar la organización de horarios de la universidad, ya que a estas les vale madres el bienestar de sus estudiantes.</p>

        <div className="about-links">
          <a
            className="about-link-card"
            href="https://www.instagram.com/zergiopalacios/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="about-link-titulo">Contacto</span>
            <span className="about-link-texto">Cualquier fallo o sugerencia escribeme :D</span>
          </a>

          <a
            className="about-link-card about-link-card--kofi"
            href="https://ko-fi.com/zergiopc"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ko-fi"
          >
            <img className="about-link-icon about-link-icon--kofi" src={iconKofi} alt="Support me on Ko-fi" />
          </a>

          <a
            className="about-link-card"
            href="https://github.com/ZergioPC/Horario-Maker"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img className="about-link-icon" src={iconGithub} alt="GitHub" />
            <span className="about-link-titulo">GitHub</span>
            <span className="about-link-texto">Repositorio del proyecto</span>
          </a>
        </div>
      </div>
    </HorarioModal>
  );
}

export { HorarioAbout };
