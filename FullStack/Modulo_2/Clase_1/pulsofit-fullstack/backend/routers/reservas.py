from itertools import count

from fastapi import APIRouter, HTTPException

from datos import buscar_clase, reservas
from modelos import Reserva, ReservaCrear

router = APIRouter(prefix="/reservas", tags=["reservas"])
consecutivo = count(1)


@router.post("", response_model=Reserva, status_code=201)
def crear_reserva(datos: ReservaCrear):
    clase = buscar_clase(datos.clase_id)
    if clase is None:
        raise HTTPException(status_code=404, detail="Esa clase no existe.")
    if clase["cupos"] == 0:
        raise HTTPException(status_code=409, detail="Esa clase ya no tiene cupos.")
    clase["cupos"] -= 1
    reserva = {
        "id": next(consecutivo),
        "clase": clase["nombre"],
        "hora": clase["hora"],
        **datos.model_dump(),
    }
    reservas.append(reserva)
    return reserva


@router.get("", response_model=list[Reserva])
def listar_reservas():
    return reservas


@router.delete("/{reserva_id}", status_code=204)
def cancelar_reserva(reserva_id: int):
    for reserva in reservas:
        if reserva["id"] == reserva_id:
            reservas.remove(reserva)
            clase = buscar_clase(reserva["clase_id"])
            clase["cupos"] += 1
            return
    raise HTTPException(status_code=404, detail="Esa reserva no existe.")