import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";

const api = axios.create({ baseURL: "/ejemplos/cliente" });

function Libreria() {
  const [libros, setLibros] = useState([]);
  const [autores, setAutores] = useState([]);

  useEffect(() => {
    async function cargar() {
      const respuestaLibros = await api.get("/libros.json");
      const respuestaAutores = await api.get("/autores.json");
      setLibros(respuestaLibros.data);
      setAutores(respuestaAutores.data);
    }
    cargar();
  }, []);

  return <p>La librería tiene {libros.length} libros de {autores.length} autores.</p>;
}

createRoot(document.getElementById("raiz")).render(<Libreria />);