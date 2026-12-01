import React, { useState } from 'react'
import Quiz from './components/Quiz'
import ResultadoQuiz from './components/ResultadoQuiz'
import Onboarding from './components/Onboarding'
import Navbar from './components/Navbar'
import Login from './components/Login'
import { lerUsuario, salvarUsuario, removerUsuario } from './api'

export default function App() {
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-rosaCha to-rosaBebe text-gray-800 selection:bg-rosaCha selection:text-white">
      <Navbar usuario={usuario} aoSair={sair} />
      {conteudo}
    </div>
  )
}
