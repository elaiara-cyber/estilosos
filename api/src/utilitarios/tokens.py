import base64
import hashlib
import hmac
import json
import os
import time

from dotenv import load_dotenv

load_dotenv(dotenv_path=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../.env'))

CHAVE_PADRAO = 'estilosos_chave_local'


def _chave_secreta() -> str:
    return os.getenv('CHAVE_SECRETA') or CHAVE_PADRAO


def _tempo_validade() -> int:
    try:
        minutos = int(os.getenv('TEMPO_SESSAO_MINUTOS', '720'))
    except ValueError:
        minutos = 720
    return max(5, minutos) * 60


def _assinar(corpo: str) -> str:
    digesto = hmac.new(_chave_secreta().encode('utf-8'), corpo.encode('utf-8'), hashlib.sha256)
    return digesto.hexdigest()


def gerar_token(usuario_id: int, email: str) -> str:
    payload = {
        'uid': int(usuario_id),
        'email': email,
        'exp': int(time.time()) + _tempo_validade(),
    }
    corpo = json.dumps(payload, separators=(',', ':'), sort_keys=True)
    codificado = base64.urlsafe_b64encode(corpo.encode('utf-8')).decode('ascii').rstrip('=')
    return f"{codificado}.{_assinar(codificado)}"


def validar_token(token: str):
    try:
        corpo, assinatura = token.split('.', 1)
        if not hmac.compare_digest(assinatura, _assinar(corpo)):
            return None
        padding = '=' * (-len(corpo) % 4)
        payload = json.loads(base64.urlsafe_b64decode(corpo + padding))
        if int(payload.get('exp', 0)) < time.time():
            return None
        if not payload.get('uid') or not payload.get('email'):
            return None
        return payload
    except Exception:
        return None
