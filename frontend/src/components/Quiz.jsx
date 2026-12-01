import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { cabecalhosAuth, sairSeNaoAutenticado } from '../api'

export default function Quiz({ aoFinalizar }) {
  const { t } = useTranslation()
  const textoPergunta = (pergunta) => t(`perguntas.${pergunta.id}.texto`, { defaultValue: pergunta.texto })
  const textoOpcao = (pergunta, opcao) => t(`perguntas.${pergunta.id}.opcoes.${opcao.id}`, { defaultValue: opcao.texto })
  const [perguntas, setPerguntas] = useState([])
  const [indiceAtual, setIndiceAtual] = useState(0)
  const [sessaoId, setSessaoId] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [resPerguntas, resSessao] = await Promise.all([
          fetch('/api/quiz/perguntas', { headers: cabecalhosAuth() }),
          fetch('/api/quiz/sessao', { method: 'POST', headers: cabecalhosAuth() })
        ])

        if (sairSeNaoAutenticado(resPerguntas) || sairSeNaoAutenticado(resSessao)) {
          return
        }

        const dadosPerguntas = await resPerguntas.json()
        const dadosSessao = await resSessao.json()

        if (dadosPerguntas.sucesso) {
          setPerguntas(dadosPerguntas.dados)
        }
        if (dadosSessao.sucesso) {
          setSessaoId(dadosSessao.sessao_id)
        }
      } catch (err) {
        setErro(t('quiz.erroCarregar'))
      } finally {
        setCarregando(false)
      }
    }
    carregarDados()
  }, [])

  const selecionarOpcao = async (perguntaId, opcaoId) => {
    if (enviando) return
    setEnviando(true)
    setErro('')

    try {
      const resposta = await fetch('/api/quiz/resposta', {
        method: 'POST',
        headers: cabecalhosAuth({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          sessao_id: sessaoId,
          pergunta_id: perguntaId,
          opcao_id: opcaoId
        })
      })

      if (sairSeNaoAutenticado(resposta)) {
        return
      }

      const resultado = await resposta.json()

      if (!resultado.sucesso) {
        setErro(resultado.mensagem || t('quiz.erroSalvar'))
        return
      }

      if (indiceAtual < perguntas.length - 1) {
        setIndiceAtual(prev => prev + 1)
      } else {
        aoFinalizar(sessaoId)
      }
    } catch (err) {
      setErro(t('erros.conexao'))
    } finally {
      setEnviando(false)
    }
  }

  if (carregando) {
    return (
      <section className="flex min-h-[calc(100dvh-7.5rem)] items-center justify-center">
        <div role="status" aria-live="polite" className="space-y-4 text-center">
          <div className="w-10 h-10 border-4 border-rosaCha border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-600 text-sm dark:text-slate-300">{t('quiz.carregando')}</p>
        </div>
      </section>
    )
  }

  if (erro && perguntas.length === 0) {
    return (
      <section className="flex min-h-[calc(100dvh-7.5rem)] items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p role="alert" className="text-sm text-red-800">{erro}</p>
          <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-gray-100 transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
            {t('quiz.tentarNovamente')}
          </button>
        </div>
      </section>
    )
  }

  const pergunta = perguntas[indiceAtual]
  const progresso = ((indiceAtual + 1) / perguntas.length) * 100

  return (
    <section className="flex min-h-[calc(100dvh-7.5rem)] items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-2xl space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold text-rosaCha">{t('quiz.progresso', { atual: indiceAtual + 1, total: perguntas.length })}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{Math.round(progresso)}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={t('quiz.progresso', { atual: indiceAtual + 1, total: perguntas.length })}
            aria-valuemin={0}
            aria-valuemax={perguntas.length}
            aria-valuenow={indiceAtual + 1}
            className="h-2.5 w-full overflow-hidden rounded-full bg-rose-100"
          >
            <div
              className="h-full rounded-full bg-rosaCha transition-all duration-500 ease-out"
              style={{ width: `${progresso}%` }}
            ></div>
          </div>
        </div>

        <div className="glass-card-light space-y-7 rounded-[2rem] p-5 sm:p-9">
          <h2 className="text-center text-xl font-bold leading-relaxed text-slate-900 dark:text-slate-100 sm:text-2xl">
            {textoPergunta(pergunta)}
          </h2>

          <div className="grid gap-3">
            {pergunta.opcoes.map(opcao => (
              <button
                key={opcao.id}
                onClick={() => selecionarOpcao(pergunta.id, opcao.id)}
                disabled={enviando}
                aria-busy={enviando}
                className="group flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-base font-semibold text-slate-800 transition hover:border-rosaCha hover:bg-rose-50/60 active:scale-[0.995] disabled:cursor-wait disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 sm:px-5"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sm font-bold text-slate-600 transition group-hover:border-rosaCha group-hover:bg-white group-hover:text-rosaCha dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:bg-slate-800">
                  {pergunta.opcoes.indexOf(opcao) + 1}
                </span>
                <span className="min-w-0 flex-1">{textoOpcao(pergunta, opcao)}</span>
              </button>
            ))}
          </div>

          {erro && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-center text-red-800">{erro}</p>
          )}

          {enviando && (
            <div role="status" aria-live="polite" className="flex items-center justify-center gap-2 text-sm text-slate-600">
              <div className="w-4 h-4 border-2 border-rosaCha border-t-transparent rounded-full animate-spin"></div>
              {t('quiz.salvando')}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
