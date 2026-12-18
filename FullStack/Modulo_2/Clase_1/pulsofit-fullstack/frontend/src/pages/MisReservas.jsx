import { useEffect, useState } from "react";
import { cancelarReserva, listarReservas } from "../services/reservasService.js";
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

  async function cancelar(id) {
    try {
      await cancelarReserva(id);
      setReservas(reservas.filter((reserva) => reserva.id !== id));
    } catch (falla) {
      setError(mensajeDeError(falla));
    }
  }

  if (error) {
    return <p className="font-bold text-red-600">{error}</p>;
  }

  if (reservas === null) {
    return <p className="text-slate-600">Cargando reservas…</p>;
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-2 text-xl font-bold">Mis reservas ({reservas.length})</h2>
      {reservas.length === 0 ? (
        <p className="text-slate-600">Aún no tienes reservas.</p>
      ) : (
        <ul className="divide-y divide-slate-200">
          {reservas.map((reserva) => (
            <li key={reserva.id} className="flex items-center justify-between gap-4 py-2">
              <span>
                {reserva.clase} · {reserva.hora} · {reserva.nombre}
              </span>
              <button
                type="button"
                onClick={() => cancelar(reserva.id)}
                className="rounded-md border border-red-600 px-3 py-1 text-sm font-bold text-red-600 hover:bg-red-50"
              >
                Cancelar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default MisReservas;