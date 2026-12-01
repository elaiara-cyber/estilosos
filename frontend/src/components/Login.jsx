import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Login({ aoEntrar }) {
  const { t } = useTranslation()
  const [modo, setModo] = useState('entrar')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  const cadastrando = modo === 'cadastrar'

  const trocarModo = () => {
    setModo(cadastrando ? 'entrar' : 'cadastrar')
    setErro('')
  }

  const enviar = async (evento) => {
    evento.preventDefault()
    if (enviando) return

    setEnviando(true)
    setErro('')

    try {
      const rota = cadastrando ? '/api/auth/cadastro' : '/api/auth/login'
      const resposta = await fetch(rota, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      })
      const dados = await resposta.json().catch(() => ({}))

      if (!resposta.ok || !dados.sucesso) {
        if (resposta.status === 401) setErro(t('login.erroCredenciais'))
        else if (resposta.status === 409) setErro(t('login.erroJaCadastrado'))
        else if (resposta.status === 422) setErro(t('login.erroFormulario'))
        else setErro(dados.mensagem || t('erros.conexao'))
        return
      }

      aoEntrar({ ...dados.usuario, token: dados.token })
    } catch {
      setErro(t('erros.conexao'))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[450px] bg-gradient-to-tr from-rosaCha/20 via-pink-300/10 to-rosaBebe/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white backdrop-blur-2xl p-8 sm:p-10 rounded-3xl border border-white/30 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-white/30 text-xs font-bold text-rosaCha">
              <span>Estilosos</span>
            </div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">
              {cadastrando ? t('login.tituloCadastrar') : t('login.tituloEntrar')}
            </h1>
            <p className="text-sm text-gray-600 leading-relaxed">
              {cadastrando ? t('login.subtituloCadastrar') : t('login.subtituloEntrar')}
            </p>
          </div>

          <form onSubmit={enviar} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-xs font-bold text-rosaCha uppercase tracking-wider">
                {t('login.email')}
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('login.placeholderEmail')}
                className="w-full px-4 py-3 rounded-xl bg-white border text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:border-rosaCha focus:ring-2 focus:ring-rosaCha/30 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-senha" className="text-xs font-bold text-rosaCha uppercase tracking-wider">
                {t('login.senha')}
              </label>
              <input
                id="login-senha"
                type="password"
                autoComplete={cadastrando ? 'new-password' : 'current-password'}
                required
                minLength={6}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder={t('login.placeholderSenha')}
                className="w-full px-4 py-3 rounded-xl bg-white border text-gray-800 text-sm placeholder:text-gray-400 focus:outline-none focus:border-rosaCha focus:ring-2 focus:ring-rosaCha/30 transition"
              />
            </div>

            {erro && (
              <p className="text-red-400 text-xs text-center">{erro}</p>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="w-full px-6 py-4 rounded-2xl bg-gradient-to-r from-rosaCha via-pink-400 to-rosaBebe hover:from-rosaCha hover:to-pink-400 text-white font-extrabold text-base transition duration-300 shadow-xl flex items-center justify-center gap-3 disabled:opacity-70"
            >
              {enviando ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>{cadastrando ? t('login.criando') : t('login.verificando')}</span>
                </>
              ) : (
                <span>{cadastrando ? t('login.cadastrar') : t('login.entrar')}</span>
              )}
            </button>
          </form>

          <div className="text-center space-y-3">
            <button
              type="button"
              onClick={trocarModo}
              className="text-xs font-semibold text-pink-500 hover:text-rosaCha transition"
            >
              {cadastrando ? t('login.trocarParaEntrar') : t('login.trocarParaCadastrar')}
            </button>

            <p className="text-[11px] text-gray-500 font-mono">
              {t('login.demo', { email: 'demo@estilosos.com', senha: 'estilosos123' })}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
