import { Link } from "react-router";

function Inicio() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="hero__eyebrow"><span aria-hidden="true" /> Tu energía, en movimiento</p>
        <h2 className="hero__title">Entrena a tu <span>ritmo.</span></h2>
        <p className="hero__description">
          Encuentra tu próxima clase, reserva tu cupo y haz que cada entrenamiento cuente.
        </p>
        <Link to="/clases" className="button button--primary">
          Explorar clases <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__ring hero-art__ring--outer" />
        <div className="hero-art__ring hero-art__ring--inner" />
        <div className="hero-art__core">PF</div>
        <div className="hero-art__label hero-art__label--top">FUERZA</div>
        <div className="hero-art__label hero-art__label--bottom">ENERGÍA · CONSTANCIA</div>
        <span className="hero-art__spark hero-art__spark--one">+</span>
        <span className="hero-art__spark hero-art__spark--two">+</span>
      </div>
    </section>
  );
}

export default Inicio;