from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()
libros = [{"id": 1, "titulo": "Cien años de soledad"}]


@app.get("/libros")
def listar_libros():
    return libros


@app.delete("/libros/{libro_id}", status_code=204)
def borrar_libro(libro_id: int):
    for libro in libros:
        if libro["id"] == libro_id:
            libros.remove(libro)
            return
    raise HTTPException(status_code=404, detail="Ese libro no existe.")


cliente = TestClient(app)
respuesta = cliente.get("/libros")
print(respuesta.status_code, respuesta.text)
print(respuesta.json()[0]["titulo"])
respuesta = cliente.delete("/libros/1")
print(respuesta.status_code, respuesta.text)
respuesta = cliente.delete("/libros/1")
print(respuesta.status_code, respuesta.text)