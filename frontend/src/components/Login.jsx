import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Login({ aoEntrar }) {
  const { t } = useTranslation()
  const [modo, setModo] = useState('entrar')
  const [nomeUsuario, setNomeUsuario] = useState('')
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
        body: JSON.stringify({
          email,
          senha,
          ...(cadastrando ? { nome_usuario: nomeUsuario } : {})
        })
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
    <section className="relative flex min-h-[calc(100dvh-7.5rem)] items-center justify-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -right-32 -top-20 h-80 w-80 rounded-full bg-rose-100/70 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-pink-100/60 blur-3xl"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="glass-card-light space-y-7 rounded-[2rem] p-6 sm:p-10">
          <div className="text-center space-y-2">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-rosaCha">
              <span className="h-1.5 w-1.5 rounded-full bg-rosaCha" aria-hidden="true"></span>
              <span>{t('onboarding.badge')}</span>
            </div>
            <h1 className="pt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              {cadastrando ? t('login.tituloCadastrar') : t('login.tituloEntrar')}
            </h1>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {cadastrando ? t('login.subtituloCadastrar') : t('login.subtituloEntrar')}
            </p>
          </div>

          <form onSubmit={enviar} className="space-y-5">
            {cadastrando && (
              <div className="space-y-1.5">
                <label htmlFor="login-nome" className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {t('login.nomeUsuario')}
                </label>
                <input
                  id="login-nome"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={50}
                  value={nomeUsuario}
                  onChange={(e) => setNomeUsuario(e.target.value)}
                  placeholder={t('login.placeholderNomeUsuario')}
                  className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-rosaCha focus:outline-none focus:ring-2 focus:ring-rosaCha/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-sm font-bold text-slate-700 dark:text-slate-300">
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
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-rosaCha focus:outline-none focus:ring-2 focus:ring-rosaCha/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="login-senha" className="text-sm font-bold text-slate-700 dark:text-slate-300">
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
                className="min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-900 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-rosaCha focus:outline-none focus:ring-2 focus:ring-rosaCha/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>

            {erro && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{erro}</p>
            )}

            <button
              type="submit"
              disabled={enviando}
              className="flex min-h-14 w-full items-center justify-center gap-3 rounded-xl bg-rosaCha px-6 text-base font-bold text-white shadow-lg shadow-rosaCha/20 transition hover:bg-pink-800 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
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
              className="min-h-11 cursor-pointer px-2 text-sm font-semibold text-rosaCha underline-offset-4 transition hover:text-pink-800 hover:underline"
            >
              {cadastrando ? t('login.trocarParaEntrar') : t('login.trocarParaCadastrar')}
            </button>

            <p className="break-words text-xs text-slate-500 dark:text-slate-400">
              {t('login.demo', { email: 'demo@estilosos.com', senha: 'estilosos123' })}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
