import { useState } from "react";
import { validarReserva } from "../utils/validarReserva.js";

function FormularioReserva({ clase, onConfirmar }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState("");

  async function enviar(evento) {
    evento.preventDefault();
    const encontrados = validarReserva({ nombre, correo });
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      return;
    }
    await onConfirmar({ nombre: nombre.trim(), correo: correo.trim() });
    setMensaje(`¡Listo, ${nombre.trim()}! Tu cupo en ${clase.nombre} quedó reservado.`);
    setNombre("");
    setCorreo("");
  }

  return (
    <form onSubmit={enviar} noValidate className="reserve-form">
      <p className="reserve-form__eyebrow">Da el siguiente paso</p>
      <h2 className="reserve-form__title">Reserva tu cupo</h2>
      {mensaje && <p className="status-message status-message--success">{mensaje}</p>}
      <p className="reserve-form__summary">
        {clase ? `${clase.nombre} · ${clase.hora}` : "Elige una clase con el botón Reservar."}
      </p>

      <label htmlFor="nombre" className="form-label">
        Nombre
      </label>
      <input
        id="nombre"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
        className="form-input"
      />
      {errores.nombre && <p className="form-error">{errores.nombre}</p>}

      <label htmlFor="correo" className="form-label form-label--spaced">
        Correo
      </label>
      <input
        id="correo"
        type="email"
        value={correo}
        onChange={(evento) => setCorreo(evento.target.value)}
        className="form-input"
      />
      {errores.correo && <p className="form-error">{errores.correo}</p>}

      <button
        type="submit"
        disabled={!clase}
        className="button button--primary reserve-form__submit"
      >
        Confirmar reserva
      </button>
    </form>
  );
}

export default FormularioReserva;