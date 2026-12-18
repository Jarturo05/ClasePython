const servidor = ["Ana", "Luis", "Marta"];
let pantalla = [...servidor];

async function borrarEnServidor(nombre) {
  const posicion = servidor.indexOf(nombre);
  if (posicion === -1) {
    throw new Error(`${nombre} no está en la lista`);
  }
  servidor.splice(posicion, 1);
}

async function cancelar(nombre) {
  try {
    await borrarEnServidor(nombre);
    pantalla = pantalla.filter((invitado) => invitado !== nombre);
  } catch (error) {
    console.log("Error:", error.message);
  }
  console.log("Servidor:", servidor, "| Pantalla:", pantalla);
}

await cancelar("Luis");
await cancelar("Pedro");