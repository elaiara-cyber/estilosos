import React from 'react'
import { useTranslation } from 'react-i18next'

const IDIOMAS = [
  { codigo: 'pt', nome: 'Português' },
  { codigo: 'en', nome: 'English' },
  { codigo: 'es', nome: 'Español' },
]

export default function Navbar({ usuario, aoSair }) {
  const { t, i18n } = useTranslation()
  const idiomaAtual = i18n.resolvedLanguage

  const trocarIdioma = (codigo) => {
    i18n.changeLanguage(codigo)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rose-100/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl" aria-label="Estilosos">
          estilosos<span className="text-rosaCha">.</span>
        </span>
        <div className="flex shrink-0 items-center gap-1">
          {usuario && (
            <button
              type="button"
              onClick={aoSair}
              title={usuario.email}
              aria-label={t('navbar.sair')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-rose-100 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 sm:min-w-0"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 17l5-5-5-5m5 5H3m9-9h5a2 2 0 012 2v14a2 2 0 01-2 2h-5" />
              </svg>
              <span className="hidden sm:inline">{t('navbar.sair')}</span>
            </button>
          )}

          <nav aria-label={t('navbar.idiomas')} className="flex items-center gap-0 rounded-full border border-rose-100 bg-white p-0.5">
            {IDIOMAS.map(({ codigo, nome }) => {
              const ativo = idiomaAtual === codigo
              return (
                <button
                  key={codigo}
                  type="button"
                  onClick={() => trocarIdioma(codigo)}
                  title={nome}
                  aria-label={t('navbar.selecionarIdioma', { idioma: nome })}
                  aria-pressed={ativo}
                  className={`flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-xs font-bold uppercase transition duration-200 hover:bg-rose-50 ${
                    ativo ? 'bg-rose-100 ring-1 ring-rosaCha/20' : ''
                  }`}
                >
                  <span aria-hidden="true">{codigo}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </header>
  )
}
