import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import Inicio from "./pages/Inicio.jsx";
import Clases from "./pages/Clases.jsx";
import DetalleClase from "./pages/DetalleClase.jsx";
import MisReservas from "./pages/MisReservas.jsx";
import Login from "./pages/Login.jsx";
import NoEncontrada from "./pages/NoEncontrada.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/clases" element={<Clases />} />
        <Route path="/clases/:id" element={<DetalleClase />} />
        <Route path="/mis-reservas" element={<MisReservas />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}

export default App;