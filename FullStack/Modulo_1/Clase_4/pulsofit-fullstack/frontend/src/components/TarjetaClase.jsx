import { Link } from "react-router";

function TarjetaClase({ clase }) {
  return (
    <article className="class-card">
      <div className="class-card__topline">
        <span className="class-card__tag">PULSOFIT CLASES</span>
        <span className={`class-card__availability${clase.cupos === 0 ? " is-full" : ""}`}>
          {clase.cupos === 0 ? "Completa" : `${clase.cupos} cupos`}
        </span>
      </div>
      <h3 className="class-card__title">{clase.nombre}</h3>
      <div className="class-card__details">
        <p><span>Entrenador</span>{clase.entrenador}</p>
        <p><span>Horario</span>{clase.hora}</p>
      </div>
      {clase.cupos === 0 ? (
        <button type="button" disabled className="button button--disabled">
          Agotada
        </button>
      ) : (
        <Link to={`/clases/${clase.id}`} className="button button--card">
          Ver y reservar <span aria-hidden="true">↗</span>
        </Link>
      )}
    </article>
  );
}

export default TarjetaClase;