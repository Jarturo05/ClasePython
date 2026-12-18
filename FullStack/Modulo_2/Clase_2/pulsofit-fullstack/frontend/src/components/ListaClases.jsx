import TarjetaClase from "./TarjetaClase.jsx";

function ListaClases({ clases }) {
  return (
    <section className="class-grid" aria-label="Clases disponibles">
      {clases.map((clase) => (
        <TarjetaClase key={clase.id} clase={clase} />
      ))}
    </section>
  );
}

export default ListaClases;