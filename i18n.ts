import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

export const locales = [
  'en', 'fr', 'es', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'hi',
  'ko', 'ar', 'tr', 'el', 'pl', 'nl', 'id', 'vi', 'th', 'uk',
] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export const localeNames: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  de: 'Deutsch',
  it: 'Italiano',
  pt: 'Português',
  ru: 'Русский',
  zh: '中文',
  ja: '日本語',
  hi: 'हिन्दी',
  ko: '한국어',
  ar: 'العربية',
  tr: 'Türkçe',
  el: 'Ελληνικά',
  pl: 'Polski',
  nl: 'Nederlands',
  id: 'Bahasa Indonesia',
  vi: 'Tiếng Việt',
  th: 'ภาษาไทย',
  uk: 'Українська',
}

export default getRequestConfig(async ({ requestLocale }) => {
  // Get the locale from the request
  const locale = await requestLocale

  // Return 404 if locale is not in our list
  if (!locale || !locales.includes(locale as Locale)) {
    notFound()
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})