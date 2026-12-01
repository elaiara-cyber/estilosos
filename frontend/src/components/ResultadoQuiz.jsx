import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { cabecalhosAuth, sairSeNaoAutenticado } from '../api'

export default function ResultadoQuiz({ sessaoId, aoRefazer }) {
  const { t } = useTranslation()
  const [resultado, setResultado] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregarResultado = async () => {
      try {
        const resposta = await fetch(`/api/quiz/resultado?sessao_id=${sessaoId}`, {
          headers: cabecalhosAuth()
        })

        if (sairSeNaoAutenticado(resposta)) {
          return
        }

        const dados = await resposta.json()

        if (dados.sucesso) {
          setResultado(dados.dados)
        } else {
          setErro(dados.mensagem || t('resultado.erroCalcular'))
        }
      } catch (err) {
        setErro(t('erros.conexao'))
      } finally {
        setCarregando(false)
      }
    }
    carregarResultado()
  }, [sessaoId])

  if (carregando) {
    return (
      <section className="flex min-h-[calc(100dvh-7.5rem)] items-center justify-center">
        <div role="status" aria-live="polite" className="space-y-4 text-center">
          <div className="w-10 h-10 border-4 border-rosaCha border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-600 text-sm dark:text-slate-300">{t('resultado.carregando')}</p>
        </div>
      </section>
    )
  }

  if (erro) {
    return (
      <section className="flex min-h-[calc(100dvh-7.5rem)] items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p role="alert" className="text-sm text-red-800">{erro}</p>
          <button onClick={aoRefazer} className="px-4 py-2 rounded-xl bg-white border border-white/30 text-slate-700 text-sm font-semibold hover:bg-gray-100 transition">
            {t('resultado.refazer')}
          </button>
        </div>
      </section>
    )
  }

  const estilo = resultado.estilo_principal
  const secundarios = resultado.estilos_secundarios || []
  const pontuacoes = resultado.todas_pontuacoes || {}

  return (
    <section className="relative px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-3 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rosaCha">
            <span className="w-2 h-2 rounded-full bg-rosaCha animate-pulse"></span>
            <span>{t('resultado.badge')}</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            {t('resultado.titulo')}
          </h1>
        </div>

        <div className="glass-card-light space-y-6 rounded-[2rem] p-6 sm:p-10">
          <div className="text-center space-y-2">
            <span className="mx-auto inline-flex rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-rosaCha">
              Estilosos
            </span>
            <h2 className="text-3xl font-bold text-rosaCha sm:text-4xl">
              {estilo.nome}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-300">
              {t('resultado.pontuacao', { pts: resultado.pontuacao_principal, total: resultado.pontuacao_total })}
            </p>
          </div>

          <p className="text-center text-base leading-7 text-slate-700 dark:text-slate-300">
            {estilo.descricao}
          </p>

          <div className="border-t border-rose-100 pt-6">
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-rosaCha">{t('resultado.dicas')}</h3>
            <div className="rounded-xl border border-rose-100 bg-rose-50/50 p-5">
              <pre className="whitespace-pre-wrap font-sans text-base leading-7 text-slate-700 dark:text-slate-300">
                {estilo.dicas}
              </pre>
            </div>
          </div>
        </div>

        {secundarios.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">{t('resultado.compativeis')}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {secundarios.map(s => (
                <div key={s.id} className="space-y-2 rounded-2xl border border-rose-100 bg-white p-6 text-center dark:border-slate-700 dark:bg-slate-900">
                  <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">{s.nome}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{t('resultado.pontos', { pts: s.pontuacao })}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-rose-100 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:p-6">
          <h3 className="mb-4 text-center text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">{t('resultado.pontuacaoCompleta')}</h3>
          <div className="space-y-3">
            {Object.entries(pontuacoes).map(([nome, pts]) => {
              const pct = Math.round((pts / resultado.pontuacao_total) * 100)
              return (
                <div key={nome} className="flex items-center gap-3">
                  <span className="w-24 shrink-0 truncate text-right text-xs font-bold text-slate-700 dark:text-slate-300 sm:w-32 sm:text-sm">{nome}</span>
                  <div
                    role="progressbar"
                    aria-label={nome}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={pct}
                    className="h-3 flex-1 overflow-hidden rounded-full bg-rose-100"
                  >
                    <div
                      className="h-full rounded-full bg-rosaCha transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    ></div>
                  </div>
                  <span className="w-12 text-right text-sm font-semibold tabular-nums text-slate-600 dark:text-slate-300">{pct}%</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={aoRefazer}
            className="flex min-h-14 items-center gap-2 rounded-xl bg-rosaCha px-8 text-base font-bold text-white shadow-lg shadow-rosaCha/20 transition hover:bg-pink-800 active:scale-[0.99]"
          >
            <span>{t('resultado.refazer')}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7v5h-5M4 17v-5h5m-4.5-2a7 7 0 0112-3L20 12M4 12l3.5 5a7 7 0 0012-3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
