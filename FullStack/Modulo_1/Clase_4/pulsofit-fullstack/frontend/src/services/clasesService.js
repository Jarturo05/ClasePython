import { cliente } from "../api/cliente.js";

export async function listarClases() {
  const respuesta = await cliente.get("/clases");
  return respuesta.data;
}

export async function obtenerClase(id) {
  const respuesta = await cliente.get(`/clases/${id}`);
  return respuesta.data;
}