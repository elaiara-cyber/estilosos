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
      <section className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-rosaCha border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-slate-600 text-sm">{t('quiz.carregando')}</p>
        </div>
      </section>
    )
  }

  if (erro && perguntas.length === 0) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-sm">{erro}</p>
          <button onClick={() => window.location.reload()} className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-gray-100 transition">
            {t('quiz.tentarNovamente')}
          </button>
        </div>
      </section>
    )
  }

  const pergunta = perguntas[indiceAtual]
  const progresso = ((indiceAtual + 1) / perguntas.length) * 100

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-r from-rosaCha/20 via-pink-300/10 to-rosaBebe/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-2xl w-full relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-rosaCha">{t('quiz.progresso', { atual: indiceAtual + 1, total: perguntas.length })}</span>
          <div className="w-full bg-white rounded-full h-2.5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rosaCha via-pink-400 to-rosaBebe rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progresso}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white backdrop-blur-2xl p-8 sm:p-10 rounded-3xl border border-white/30 shadow-2xl space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center leading-relaxed">
            {textoPergunta(pergunta)}
          </h2>

          <div className="grid gap-3">
            {pergunta.opcoes.map(opcao => (
              <button
                key={opcao.id}
                onClick={() => selecionarOpcao(pergunta.id, opcao.id)}
                disabled={enviando}
                className="w-full text-left px-5 py-4 rounded-xl bg-white border text-gray-800 font-medium text-sm hover:border-rosaCha hover:bg-gray-50 transition duration-200 flex items-center gap-3 group"
                style={{ cursor: 'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22 viewBox=%220 0 24 24%22><path fill=%22%23db2777%22 d=%22M12 21s-6.7-4.3-9.3-8.5C.7 9.3 2 5.5 5.2 4.7 7 4.2 9 5 10.3 6.6 11 7.5 12 8.5 12 8.5s1-1 1.7-1.9C15 5 17 4.2 18.8 4.7c3.2.8 4.5 4.6 2.5 7.8C18.7 16.7 12 21 12 21z%22/></svg>") 12 12, pointer' }}
              >
                <span className="w-8 h-8 rounded-lg bg-white border flex items-center justify-center text-xs font-bold text-rosaCha group-hover:border-rosaCha group-hover:text-rosaCha transition shrink-0">
                  {pergunta.opcoes.indexOf(opcao) + 1}
                </span>
                <span>{textoOpcao(pergunta, opcao)}</span>
              </button>
            ))}
          </div>

          {erro && (
            <p className="text-red-400 text-xs text-center">{erro}</p>
          )}

          {enviando && (
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
              <div className="w-4 h-4 border-2 border-rosaCha border-t-transparent rounded-full animate-spin"></div>
              {t('quiz.salvando')}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
