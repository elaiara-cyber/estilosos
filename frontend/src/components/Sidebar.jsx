import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { cabecalhosAuth, sairSeNaoAutenticado } from '../api'

export default function Sidebar({ aberto, aoFechar, usuario, aoAbrirResultado }) {
  const { t } = useTranslation()
  const [historico, setHistorico] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!aberto || !usuario) return

    const carregarHistorico = async () => {
      setCarregando(true)
      setErro('')
      try {
        const resposta = await fetch('/api/quiz/historico', {
          headers: cabecalhosAuth()
        })
        if (sairSeNaoAutenticado(resposta)) return

        const dados = await resposta.json()
        if (!dados.sucesso) {
          setErro(dados.mensagem || t('sidebar.erro'))
          return
        }
        setHistorico(dados.dados)
      } catch {
        setErro(t('sidebar.erro'))
      } finally {
        setCarregando(false)
      }
    }
    carregarHistorico()
  }, [aberto, usuario, t])

  const formatarData = (valor) => {
    if (!valor) return ''
    const data = new Date(valor.replace(' ', 'T'))
    return Number.isNaN(data.getTime())
      ? valor
      : data.toLocaleDateString(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  return (
    <>
      {aberto && (
        <button
          type="button"
          aria-label={t('sidebar.fechar')}
          onClick={aoFechar}
          className="fixed inset-0 z-[60] bg-slate-950/35 backdrop-blur-sm"
        />
      )}

      <aside
        aria-label={t('sidebar.titulo')}
        aria-hidden={!aberto}
        className={`fixed inset-y-0 left-0 z-[70] flex w-[min(22rem,calc(100vw-2rem))] flex-col border-r border-rose-100 bg-white shadow-2xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 ${
          aberto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex min-h-16 items-center justify-between border-b border-rose-100 px-4 dark:border-slate-800">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {usuario?.nome_usuario || usuario?.email}
            </p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{usuario?.email}</p>
          </div>
          <button
            type="button"
            onClick={aoFechar}
            aria-label={t('sidebar.fechar')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-slate-600 transition hover:bg-rose-50 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-rosaCha">
            {t('sidebar.meusQuizes')}
          </h2>

          {carregando && (
            <div role="status" className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-rosaCha border-t-transparent" />
              {t('sidebar.carregando')}
            </div>
          )}

          {!carregando && erro && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {erro}
            </p>
          )}

          {!carregando && !erro && historico.length === 0 && (
            <p className="rounded-xl border border-rose-100 bg-rose-50/50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {t('sidebar.vazio')}
            </p>
          )}

          <div className="space-y-3">
            {historico.map((item) => (
              <button
                key={item.sessao_id}
                type="button"
                onClick={() => aoAbrirResultado(item.sessao_id)}
                className="flex w-full items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 text-left transition hover:border-rosaCha hover:bg-rose-50/60 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-rosaCha dark:hover:bg-slate-800"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xl dark:bg-slate-800">
                  {item.icone || '✨'}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-slate-900 dark:text-slate-100">
                    {item.estilo_principal || t('sidebar.resultado')}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    {formatarData(item.criada_em)} · {item.total_respostas} {t('sidebar.respostas')}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  )
}
