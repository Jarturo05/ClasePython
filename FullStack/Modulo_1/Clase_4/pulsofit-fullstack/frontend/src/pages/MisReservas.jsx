import { useEffect, useState } from "react";
import { listarReservas } from "../services/reservasService.js";
import { mensajeDeError } from "../utils/errores.js";

function MisReservas() {
  const [reservas, setReservas] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargar() {
      try {
        const datos = await listarReservas();
        setReservas(datos);
      } catch (falla) {
        setError(mensajeDeError(falla));
      }
    }
    cargar();
  }, []);

  if (error) {
    return <p className="status-message status-message--error">{error}</p>;
  }

  if (reservas === null) {
    return <p className="status-message">Cargando reservas…</p>;
  }

  return (
    <section className="reservations-panel">
      <p className="section-heading__eyebrow">Tu actividad</p>
      <h2 className="section-heading__title">Mis <span>reservas</span> <small>({reservas.length})</small></h2>
      {reservas.length === 0 ? (
        <p className="empty-state">Aún no tienes reservas.</p>
      ) : (
        <ul className="reservation-list">
          {reservas.map((reserva) => (
            <li className="reservation-list__item" key={reserva.id}>
              <span className="reservation-list__mark" aria-hidden="true">↗</span>
              <span className="reservation-list__details">
                <strong>{reserva.clase}</strong>
                <span>{reserva.hora} · {reserva.nombre}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MisReservas;