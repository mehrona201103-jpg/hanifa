import { useEffect, useState } from 'react'
import { dictionaries, languages, type Lang } from '../translations'
import { routes } from '../config/site'

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const v = localStorage.getItem('astra-lang')
      if (languages.some((k) => k === v)) return v as Lang
    } catch {
      /* Private storage may be unavailable. */
    }
    return 'ru'
  })
  const t = dictionaries[lang]
  useEffect(() => {
    try {
      localStorage.setItem('astra-lang', lang)
    } catch {
      /* Selection remains available in memory. */
    }
    document.documentElement.lang = lang === 'tj' ? 'tg' : lang
    const path = location.pathname.replace(/\/*$/, '/')
    const index = routes.findIndex((route) => route === path)
    const project = t.projects[index - 1]
    document.title =
      (index < 0 ? '404 — ' : project ? project.name + ' · ' + t.demoLabel + ' — ' : '') +
      'ASTRA TECH' +
      (index === 0 ? ' — ' + t.studio : '')
    document
      .querySelector('meta[name=description]')
      ?.setAttribute(
        'content',
        project?.desc ?? (index < 0 ? t.notFoundText : t.servicesIntro + ' ' + t.studio),
      )
  }, [lang, t])
  return { lang, setLang, t }
}
