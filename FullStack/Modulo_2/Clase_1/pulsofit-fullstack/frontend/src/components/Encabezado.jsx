import { NavLink } from "react-router";

function claseEnlace({ isActive }) {
  return isActive ? "font-bold text-orange-300" : "hover:text-orange-300";
}

function Encabezado() {
  return (
    <header className="flex flex-col gap-3 bg-slate-900 px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-2xl font-bold">PulsoFit</h1>
      <nav className="flex flex-wrap gap-4 text-sm">
        <NavLink to="/" end className={claseEnlace}>Inicio</NavLink>
        <NavLink to="/clases" className={claseEnlace}>Clases</NavLink>
        <NavLink to="/mis-reservas" className={claseEnlace}>Mis reservas</NavLink>
        <NavLink to="/login" className={claseEnlace}>Ingresar</NavLink>
      </nav>
    </header>
  );
}

export default Encabezado;