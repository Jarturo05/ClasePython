import { Outlet } from "react-router";
import Encabezado from "./Encabezado.jsx";
import PiePagina from "./PiePagina.jsx";

function Layout() {
  return (
    <div className="app-shell">
      <Encabezado />
      <main className="page-container">
        <Outlet />
      </main>
      <PiePagina />
    </div>
  );
}

export default Layout;