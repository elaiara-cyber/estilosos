from fastapi import APIRouter, Request
from ..controladores.auth_controlador import login_controlador, cadastro_controlador

router = APIRouter()


async def _payload(request: Request) -> dict:
    try:
        return await request.json()
    except Exception:
        return {}


@router.post("/auth/login")
async def login_rota(request: Request):
    return login_controlador(await _payload(request))


@router.post("/auth/cadastro")
async def cadastro_rota(request: Request):
    return cadastro_controlador(await _payload(request))
