import { useEffect, useState } from "react";
import ListaClases from "../components/ListaClases.jsx";
import { listarClases } from "../services/clasesService.js";
import { mensajeDeError } from "../utils/errores.js";

function Clases() {
  const [clases, setClases] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarClases();
        setClases(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="status-message status-message--error">{error}</p>;
  }

  if (clases === null) {
    return <p className="status-message">Cargando clases…</p>;
  }

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Encuentra tu próxima sesión</p>
        <h2 className="section-heading__title">Clases <span>de hoy</span></h2>
      </div>
      <ListaClases clases={clases} />
    </section>
  );
}

export default Clases;