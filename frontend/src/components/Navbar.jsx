import React from 'react'
import { useTranslation } from 'react-i18next'

const IDIOMAS = [
  { codigo: 'pt', nome: 'Português' },
  { codigo: 'en', nome: 'English' },
  { codigo: 'es', nome: 'Español' },
]

export default function Navbar({ usuario, aoSair, tema, aoAlternarTema, aoAbrirSidebar }) {
  const { t, i18n } = useTranslation()
  const idiomaAtual = i18n.resolvedLanguage

  const trocarIdioma = (codigo) => {
    i18n.changeLanguage(codigo)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-rose-100/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <span className="navbar-brand text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl" aria-label="Estilosos">
          estilosos<span className="text-rosaCha">.</span>
        </span>
        <div className="flex shrink-0 items-center gap-1">
          {usuario && (
            <button
              type="button"
              onClick={aoAbrirSidebar}
              title={usuario.nome_usuario || usuario.email}
              aria-label={t('sidebar.abrir')}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose-100 bg-white text-sm font-bold text-rosaCha transition hover:border-rose-300 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:text-rose-300 dark:hover:bg-slate-800"
            >
              <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-50 text-xs dark:bg-slate-800">
                {(usuario.nome_usuario || usuario.email || '?').trim().charAt(0).toUpperCase()}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={aoAlternarTema}
            title={tema === 'dark' ? 'Usar modo claro' : 'Usar modo escuro'}
            aria-label={tema === 'dark' ? 'Usar modo claro' : 'Usar modo escuro'}
            aria-pressed={tema === 'dark'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose-100 bg-white text-rosaCha transition hover:border-rose-300 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
          >
            {tema === 'dark' ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.2 14.1A8.5 8.5 0 019.9 3.8 8.5 8.5 0 1020.2 14.1z" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            )}
          </button>

          {usuario && (
            <button
              type="button"
              onClick={aoSair}
              title={usuario.email}
              aria-label={t('navbar.sair')}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-rose-100 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:min-w-0"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 17l5-5-5-5m5 5H3m9-9h5a2 2 0 012 2v14a2 2 0 01-2 2h-5" />
              </svg>
              <span className="hidden sm:inline">{t('navbar.sair')}</span>
            </button>
          )}

          <nav aria-label={t('navbar.idiomas')} className="flex items-center gap-0 rounded-full border border-rose-100 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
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
                  className={`flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-xs font-bold uppercase transition duration-200 hover:bg-rose-50 dark:text-slate-200 dark:hover:bg-slate-800 ${
                    ativo ? 'bg-rose-100 ring-1 ring-rosaCha/20 dark:bg-slate-700' : ''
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
