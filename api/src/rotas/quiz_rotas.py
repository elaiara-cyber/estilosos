from typing import Annotated
from fastapi import APIRouter, Depends, Request, Query
from ..utilitarios.autenticacao import usuario_atual
from ..controladores.quiz_controlador import (
    listar_perguntas_controlador,
    listar_estilos_controlador,
    calcular_resultado_controlador,
    salvar_resposta_controlador,
    criar_sessao_controlador,
    listar_historico_controlador
)

router = APIRouter()


@router.get("/quiz/perguntas")
def listar_perguntas_rota(usuario: Annotated[dict, Depends(usuario_atual)]):
    return listar_perguntas_controlador()


@router.get("/quiz/estilos")
def listar_estilos_rota(usuario: Annotated[dict, Depends(usuario_atual)]):
    return listar_estilos_controlador()


@router.post("/quiz/sessao")
def criar_sessao_rota(usuario: Annotated[dict, Depends(usuario_atual)]):
    return criar_sessao_controlador(usuario['uid'])


@router.post("/quiz/resposta")
async def salvar_resposta_rota(
    request: Request,
    usuario: Annotated[dict, Depends(usuario_atual)]
):
    try:
        payload = await request.json()
    except Exception:
        payload = {}
    return salvar_resposta_controlador(payload, usuario['uid'])


@router.get("/quiz/resultado")
def calcular_resultado_rota(
    usuario: Annotated[dict, Depends(usuario_atual)],
    sessao_id: str = Query(..., min_length=5, max_length=100)
):
    return calcular_resultado_controlador(sessao_id, usuario['uid'])


@router.get("/quiz/historico")
def listar_historico_rota(usuario: Annotated[dict, Depends(usuario_atual)]):
    return listar_historico_controlador(usuario['uid'])
