import re
from fastapi import status
from fastapi.responses import JSONResponse
from ..config.conexao_banco import obter_conexao
from ..utilitarios.senhas import gerar_hash, verificar_senha
from ..utilitarios.tokens import gerar_token

EMAIL_REGEX = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')


def _erro(status_code: int, mensagem: str):
    return JSONResponse(
        status_code=status_code,
        content={'sucesso': False, 'mensagem': mensagem}
    )


def _validar(email: str, senha: str):
    erros = []
    if not email or len(email) > 254 or not EMAIL_REGEX.match(email):
        erros.append(' e-mail inválido.')
    if not senha or not 6 <= len(senha) <= 128:
        erros.append(' senha inválida (mínimo de 6 caracteres).')
    return erros


def login_controlador(payload: dict):
    email = str(payload.get('email', '')).strip().lower()
    senha = str(payload.get('senha', ''))

    erros = _validar(email, senha)
    if erros:
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={'sucesso': False, 'mensagem': 'Dados inválidos.', 'erros': erros}
        )

    conexao = obter_conexao()
    try:
        cursor = conexao.cursor()
        cursor.execute(
            'SELECT id, email, nome_usuario, senha_hash FROM usuarios WHERE email = ?',
            (email,)
        )
        usuario = cursor.fetchone()
    finally:
        conexao.close()

    if not usuario or not verificar_senha(senha, usuario['senha_hash']):
        return _erro(status.HTTP_401_UNAUTHORIZED, 'E-mail ou senha incorretos.')

    return {
        'sucesso': True,
        'mensagem': 'Login realizado com sucesso!',
        'usuario': {
            'id': usuario['id'],
            'email': usuario['email'],
            'nome_usuario': usuario['nome_usuario'] or usuario['email'].split('@')[0]
        },
        'token': gerar_token(usuario['id'], usuario['email'])
    }


def cadastro_controlador(payload: dict):
    email = str(payload.get('email', '')).strip().lower()
    senha = str(payload.get('senha', ''))
    nome_usuario = str(payload.get('nome_usuario', '')).strip()

    erros = _validar(email, senha)
    if not nome_usuario or len(nome_usuario) < 2 or len(nome_usuario) > 50:
        erros.append(' nome de usuário inválido (2 a 50 caracteres).')
    if erros:
        return JSONResponse(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            content={'sucesso': False, 'mensagem': 'Dados inválidos.', 'erros': erros}
        )

    conexao = obter_conexao()
    try:
        cursor = conexao.cursor()
        cursor.execute('SELECT id FROM usuarios WHERE email = ?', (email,))
        if cursor.fetchone():
            return _erro(status.HTTP_409_CONFLICT, 'Este e-mail já está cadastrado.')

        cursor.execute(
            'INSERT INTO usuarios (email, nome_usuario, senha_hash) VALUES (?, ?, ?)',
            (email, nome_usuario, gerar_hash(senha))
        )
        conexao.commit()
        usuario_id = cursor.lastrowid
    finally:
        conexao.close()

    return JSONResponse(
        status_code=status.HTTP_201_CREATED,
        content={
            'sucesso': True,
            'mensagem': 'Conta criada com sucesso!',
            'usuario': {'id': usuario_id, 'email': email, 'nome_usuario': nome_usuario},
            'token': gerar_token(usuario_id, email)
        }
    )
