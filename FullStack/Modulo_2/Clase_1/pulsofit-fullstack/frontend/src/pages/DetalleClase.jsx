import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import FormularioReserva from "../components/FormularioReserva.jsx";
import { obtenerClase } from "../services/clasesService.js";
import { crearReserva } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

function DetalleClase() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [clase, setClase] = useState(null);
  const [error, setError] = useState("");
  const [errorReserva, setErrorReserva] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await obtenerClase(id);
        setClase(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, [id]);

  async function confirmar(datos) {
    try {
      await crearReserva({ clase_id: clase.id, ...datos });
      navigate("/mis-reservas");
    } catch (falla) {
      setErrorReserva(mensajeDeError(falla));
    }
  }

  if (error) {
    return <p className="status-message status-message--error">{error}</p>;
  }

  if (clase === null) {
    return <p className="status-message">Cargando clase…</p>;
  }

  return (
    <section className="detail-page">
      <Link to="/clases" className="text-link">
        <span aria-hidden="true">←</span> Todas las clases
      </Link>
      <div className="detail-layout">
        <div className="detail-copy">
          <p className="section-heading__eyebrow">Tu próxima sesión</p>
          <h2 className="detail-title">{clase.nombre}</h2>
          <div className="detail-facts">
            <p><span>Entrenador</span>{clase.entrenador}</p>
            <p><span>Horario</span>{clase.hora}</p>
            <p><span>Cupos disponibles</span>{clase.cupos}</p>
          </div>
        </div>
        <div className="detail-booking">
      {errorReserva ? (
        <p className="status-message status-message--error">{errorReserva}</p>
      ) : (
        <FormularioReserva clase={clase} onConfirmar={confirmar} />
      )}
        </div>
      </div>
    </section>
  );
}

export default DetalleClase;