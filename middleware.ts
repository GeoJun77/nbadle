import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n'

export default createMiddleware({
  locales,
  defaultLocale,
  // Every URL will have a locale prefix: /en /fr /es ...
  localePrefix: 'always',
})

export const config = {
  // Run on all routes except static files and Next.js internals
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}