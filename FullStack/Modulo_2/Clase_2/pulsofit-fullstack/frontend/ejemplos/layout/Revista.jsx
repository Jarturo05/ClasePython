import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Outlet, Route, Routes } from "react-router";

function Marco() {
  return (
    <div>
      <h1>Revista Semanal</h1>
      <nav>
        <Link to="/">Portada</Link> · <Link to="/deportes">Deportes</Link>
      </nav>
      <Outlet />
      <footer>© Revista Semanal</footer>
    </div>
  );
}

createRoot(document.getElementById("raiz")).render(
  <BrowserRouter basename="/ejemplos/layout">
    <Routes>
      <Route element={<Marco />}>
        <Route path="/" element={<p>Noticias de hoy · <Link to="/imprimir">Versión para imprimir</Link></p>} />
        <Route path="/deportes" element={<p>Resultados del fin de semana</p>} />
      </Route>
      <Route path="/imprimir" element={<p>Noticias de hoy, sin menú ni pie de página.</p>} />
    </Routes>
  </BrowserRouter>,
);