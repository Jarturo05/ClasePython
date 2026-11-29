import { Link, NavLink } from "react-router";

function claseEnlace({ isActive }) {
  return isActive ? "site-nav__link is-active" : "site-nav__link";
}

function Encabezado() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-brand" to="/" aria-label="PulsoFit, inicio">
          <span className="site-brand__mark" aria-hidden="true">P</span>
          <span className="site-brand__name">Pulso<span>Fit</span></span>
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
          <NavLink to="/clases" className={claseEnlace}>Clases</NavLink>
          <NavLink to="/mis-reservas" className={claseEnlace}>Mis reservas</NavLink>
          <NavLink to="/login" className="site-nav__login">Ingresar <span aria-hidden="true">↗</span></NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Encabezado;