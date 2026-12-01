from fastapi import HTTPException, Request

from .tokens import validar_token


def extrair_token(request: Request) -> str:
    autorizacao = request.headers.get('Authorization', '')
    if autorizacao.startswith('Bearer '):
        return autorizacao[7:].strip()
    return request.headers.get('X-Token-Sessao', '').strip()


def usuario_atual(request: Request) -> dict:
    token = extrair_token(request)
    payload = validar_token(token) if token else None
    if not payload:
        raise HTTPException(status_code=401, detail='Sessão inválida ou expirada. Faça login novamente.')
    return payload
