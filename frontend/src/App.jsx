import React, { useState } from 'react'
import Quiz from './components/Quiz'
import ResultadoQuiz from './components/ResultadoQuiz'
import Onboarding from './components/Onboarding'
import Navbar from './components/Navbar'
import Login from './components/Login'
import { useTranslation } from 'react-i18next'
import { lerUsuario, salvarUsuario, removerUsuario } from './api'

export default function App() {
  const { t } = useTranslation()
  const [usuario, setUsuario] = useState(lerUsuario)
  const [telaQuiz, setTelaQuiz] = useState(() => (lerUsuario() ? 'landing' : 'login'))
  const [sessaoQuiz, setSessaoQuiz] = useState('')

  const entrar = (dadosUsuario) => {
    salvarUsuario(dadosUsuario)
    setUsuario(dadosUsuario)
    setTelaQuiz('landing')
  }

  const sair = () => {
    removerUsuario()
    setUsuario(null)
    setSessaoQuiz('')
    setTelaQuiz('login')
  }

  const iniciarQuiz = () => setTelaQuiz('quiz')

  const finalizarQuiz = (sessaoId) => {
    setSessaoQuiz(sessaoId)
    setTelaQuiz('resultado')
  }

  const refazerQuiz = () => {
    setSessaoQuiz('')
    setTelaQuiz('landing')
  }

  let conteudo
  if (!usuario) {
    conteudo = <Login aoEntrar={entrar} />
  } else if (telaQuiz === 'quiz') {
    conteudo = <Quiz aoFinalizar={finalizarQuiz} />
  } else if (telaQuiz === 'resultado') {
    conteudo = <ResultadoQuiz sessaoId={sessaoQuiz} aoRefazer={refazerQuiz} />
  } else {
    conteudo = <Onboarding aoIniciar={iniciarQuiz} />
  }

  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#fff9fb] text-slate-900 selection:bg-rosaCha selection:text-white">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-lg bg-white px-4 py-3 font-semibold text-rosaCha shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('acessibilidade.pularConteudo')}
      </a>
      <Navbar usuario={usuario} aoSair={sair} />
      <main id="main-content" className="relative z-10 pt-20 pb-10">
        {conteudo}
      </main>
    </div>
  )
}
