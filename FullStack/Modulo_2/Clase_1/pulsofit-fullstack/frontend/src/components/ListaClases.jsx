import TarjetaClase from "./TarjetaClase.jsx";

function ListaClases({ clases }) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {clases.map((clase) => (
        <TarjetaClase key={clase.id} clase={clase} />
      ))}
    </section>
  );
}

export default ListaClases;