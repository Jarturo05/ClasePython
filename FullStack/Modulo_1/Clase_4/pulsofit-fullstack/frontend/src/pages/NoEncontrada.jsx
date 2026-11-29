import { Link } from "react-router";

function NoEncontrada() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h2 className="section-heading__title">Esta página <span>no existe</span></h2>
      <Link to="/" className="button button--primary">
        Volver al inicio <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}

export default NoEncontrada;