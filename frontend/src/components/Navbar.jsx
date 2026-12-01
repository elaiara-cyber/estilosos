import React from 'react'
import { useTranslation } from 'react-i18next'

const IDIOMAS = [
  { codigo: 'pt', bandeira: '🇧🇷', nome: 'Português' },
  { codigo: 'en', bandeira: '🇺🇸', nome: 'English' },
  { codigo: 'es', bandeira: '🇪🇸', nome: 'Español' },
]

export default function Navbar({ usuario, aoSair }) {
  const { t, i18n } = useTranslation()
  const idiomaAtual = i18n.resolvedLanguage

  const trocarIdioma = (codigo) => {
    i18n.changeLanguage(codigo)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center sm:justify-end items-center gap-2 px-4 sm:px-6 py-3 pointer-events-none">
      {usuario && (
        <button
          type="button"
          onClick={aoSair}
          title={usuario.email}
          className="pointer-events-auto hidden sm:flex items-center gap-1.5 bg-white/70 backdrop-blur-xl border border-white/40 rounded-full px-3 py-1.5 shadow-lg text-xs font-bold text-rosaCha hover:bg-white transition duration-200"
        >
          <span aria-hidden="true">🚪</span>
          <span>{t('navbar.sair')}</span>
        </button>
      )}

      <nav className="pointer-events-auto flex items-center gap-2 bg-white/70 backdrop-blur-xl border border-white/40 rounded-full px-3 py-1.5 shadow-lg">
        <span className="text-sm" aria-hidden="true">🌍</span>
        {IDIOMAS.map(({ codigo, bandeira, nome }) => {
          const ativo = idiomaAtual === codigo
          return (
            <button
              key={codigo}
              type="button"
              onClick={() => trocarIdioma(codigo)}
              title={nome}
              aria-label={t('navbar.selecionarIdioma', { idioma: nome })}
              aria-pressed={ativo}
              className={`w-8 h-8 flex items-center justify-center rounded-full text-lg transition duration-200 hover:scale-110 ${
                ativo
                  ? 'bg-gradient-to-r from-rosaCha to-rosaBebe shadow-md ring-2 ring-white'
                  : 'bg-white/60 hover:bg-white'
              }`}
            >
              <span aria-hidden="true">{bandeira}</span>
            </button>
          )
        })}
      </nav>
    </header>
  )
}
