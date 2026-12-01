import hashlib
import hmac
import os

ITERACOES_PBKDF2 = 260_000


def gerar_hash(senha: str) -> str:
    salt = os.urandom(16)
    digesto = hashlib.pbkdf2_hmac('sha256', senha.encode('utf-8'), salt, ITERACOES_PBKDF2)
    return f"pbkdf2_sha256${ITERACOES_PBKDF2}${salt.hex()}${digesto.hex()}"


def verificar_senha(senha: str, senha_hash: str) -> bool:
    try:
        algoritmo, iteracoes, salt_hex, digesto_hex = senha_hash.split('$')
        if algoritmo != 'pbkdf2_sha256':
            return False
        salt = bytes.fromhex(salt_hex)
        digesto = hashlib.pbkdf2_hmac('sha256', senha.encode('utf-8'), salt, int(iteracoes))
        return hmac.compare_digest(digesto.hex(), digesto_hex)
    except Exception:
        return False
