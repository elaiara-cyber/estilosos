import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import pt from './pt.json'
import en from './en.json'
import es from './es.json'

export const CHAVE_IDIOMA = 'estilosos_idioma'

const idiomaSalvo = () => {
  try {
    return window.localStorage.getItem(CHAVE_IDIOMA)
  } catch {
    return null
  }
}

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
    es: { translation: es },
  },
  lng: idiomaSalvo() || 'pt',
  fallbackLng: 'pt',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (idioma) => {
  try {
    window.localStorage.setItem(CHAVE_IDIOMA, idioma)
  } catch {
    /* localStorage indisponível */
  }
  document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : idioma
})

document.documentElement.lang = i18n.resolvedLanguage === 'pt' ? 'pt-BR' : i18n.resolvedLanguage

export default i18n
