import Logo from '../../img/Logo.svg';

const HorarioLogo = ({ className = '' }) => {
  return (
    <img
      src={Logo}
      className={`horario-logo ${className}`.trim()}
      alt=""
      aria-hidden="true"
    />
  );
};

export { HorarioLogo };
