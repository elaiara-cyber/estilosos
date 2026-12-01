const CHAVE_USUARIO = 'estilosos_usuario'

export function lerUsuario() {
  try {
    const bruto = window.localStorage.getItem(CHAVE_USUARIO)
    return bruto ? JSON.parse(bruto) : null
  } catch {
    return null
  }
}

export function salvarUsuario(usuario) {
  try {
    window.localStorage.setItem(CHAVE_USUARIO, JSON.stringify(usuario))
  } catch {
    /* localStorage indisponível */
  }
}

export function removerUsuario() {
  try {
    window.localStorage.removeItem(CHAVE_USUARIO)
  } catch {
    /* localStorage indisponível */
  }
}

export function cabecalhosAuth(extra = {}) {
  const usuario = lerUsuario()
  if (usuario && usuario.token) {
    return { ...extra, Authorization: `Bearer ${usuario.token}` }
  }
  return { ...extra }
}

export function sairSeNaoAutenticado(resposta) {
  if (resposta && resposta.status === 401) {
    removerUsuario()
    window.location.reload()
    return true
  }
  return false
}
