function traducir(error) {
  if (!error.response) {
    return "No hay conexión con el servidor. Intenta más tarde.";
  }
  if (error.response.status === 404) {
    return "Lo que buscas no existe.";
  }
  if (error.response.status === 409) {
    return error.response.data.detail;
  }
  return "Ocurrió un error inesperado. Intenta de nuevo.";
}

console.log(traducir({ message: "Network Error" }));
console.log(traducir({ response: { status: 500, data: {} } }));
console.log(traducir({ response: { status: 404, data: { detail: "Not Found" } } }));
console.log(traducir({ response: { status: 409, data: { detail: "Ese nombre de usuario ya existe." } } }));