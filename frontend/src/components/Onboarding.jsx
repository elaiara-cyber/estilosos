import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Onboarding({ aoIniciar }) {
  const { t } = useTranslation()

  return (
    <section className="relative flex min-h-[calc(100dvh-7.5rem)] items-center overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-rose-100/70 blur-3xl"></div>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="relative z-10 space-y-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rosaCha">
            <span className="h-2 w-2 rounded-full bg-rosaCha" aria-hidden="true"></span>
            <span>{t('onboarding.badge')}</span>
          </div>

          <div className="space-y-5">
            <h1 className="max-w-2xl text-balance text-5xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-slate-100 sm:text-6xl lg:text-7xl">
              {t('onboarding.tituloAntes')}{' '}
              <span className="font-display text-rosaCha">{t('onboarding.tituloDestaque')}</span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
              {t('onboarding.subtitulo')}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 text-sm font-semibold">
            <span className="rounded-full border border-rose-100 bg-white px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">{t('onboarding.tagPerguntas')}</span>
            <span className="rounded-full border border-rose-100 bg-white px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">{t('onboarding.tagEstilos')}</span>
            <span className="rounded-full border border-rose-100 bg-white px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">{t('onboarding.tagResultado')}</span>
            <span className="rounded-full border border-rose-100 bg-white px-4 py-2 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">{t('onboarding.tagPersonalizado')}</span>
          </div>

          <button
            type="button"
            onClick={aoIniciar}
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-rosaCha px-7 text-base font-bold text-white shadow-lg shadow-rosaCha/20 transition hover:bg-pink-800 active:scale-[0.99] sm:px-8 sm:text-lg"
          >
            <span>{t('onboarding.cta')}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 transition-transform group-hover:translate-x-1" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6l6 6-6 6" />
            </svg>
          </button>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t('onboarding.desenvolvidoPor')} <strong className="font-semibold text-slate-700 dark:text-slate-300">Laiara Emanuelly</strong> &amp; <strong className="font-semibold text-slate-700 dark:text-slate-300">Yasmim Ribeiro</strong>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -left-5 top-16 h-28 w-28 rounded-full border border-rose-200/80 sm:-left-8 sm:h-40 sm:w-40"></div>
          <div className="absolute -bottom-6 -right-4 h-32 w-32 rounded-full bg-rose-200/60 blur-2xl sm:-right-8 sm:h-48 sm:w-48"></div>
          <div className="relative overflow-hidden rounded-[2rem] border border-rose-100 bg-white p-4 shadow-[0_32px_80px_-40px_rgba(111,34,67,0.4)] dark:border-slate-700 dark:bg-slate-900 sm:p-6">
            <div className="relative flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-rose-100 via-pink-50 to-orange-50 p-6 sm:min-h-[27rem] sm:p-8">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[34px] border-white/50"></div>
              <div className="absolute -bottom-24 -left-14 h-64 w-64 rounded-full bg-rose-200/60"></div>
              <div className="relative flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-900/70">Estilosos</span>
                <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-rose-900">{t('onboarding.tagPerguntas')}</span>
              </div>
              <div aria-hidden="true" className="relative my-4 flex flex-1 items-center justify-center">
                <div className="absolute h-40 w-40 rounded-full bg-white/65 shadow-[0_20px_50px_-25px_rgba(111,34,67,0.3)] sm:h-48 sm:w-48"></div>
                <svg viewBox="0 0 24 24" fill="none" className="relative h-28 w-28 text-rosaCha sm:h-32 sm:w-32" stroke="currentColor" strokeWidth="1.1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46A2 2 0 0 0 2 5.35V11l4 2v8h12v-8l4-2V5.35a2 2 0 0 0-1.62-1.89z" />
                  <path strokeLinecap="round" d="M8 2a4 4 0 0 0 8 0M6 13h12" />
                </svg>
                <span className="absolute right-8 top-8 h-3 w-3 rounded-full bg-amber-400 sm:right-12 sm:top-10"></span>
                <span className="absolute bottom-8 left-8 h-2.5 w-2.5 rounded-full bg-rosaCha/60 sm:bottom-10 sm:left-12"></span>
              </div>
              <div className="relative space-y-5">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-rose-900/70">{t('onboarding.tagPersonalizado')}</p>
                  <p className="font-display text-5xl font-semibold leading-none text-rose-950 sm:text-6xl">{t('onboarding.tituloDestaque')}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/85 px-3 py-2 text-sm font-semibold text-rose-950">{t('onboarding.tagPerguntas')}</span>
                  <span className="rounded-full bg-white/85 px-3 py-2 text-sm font-semibold text-rose-950">{t('onboarding.tagEstilos')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
