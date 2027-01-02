import { useEffect, useRef, useState } from 'react'
import { Menu, X, Globe2 } from 'lucide-react'
import { languages, type Lang, type T } from '../translations'
export const sectionIds = ['home', 'services', 'portfolio', 'about', 'pricing', 'contact']

export function Logo() {
  return (
    <a className="brand inline-flex items-center" href="/#home" aria-label="ASTRA TECH">
      <img src="/favicon.svg" width="40" height="37" alt="" />
      <span>ASTRA TECH</span>
    </a>
  )
}

export function Header({ t, lang, setLang }: { t: T; lang: Lang; setLang: (v: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id))
    function update() {
      const visible = elements.filter(
        (el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.36,
      )
      setActive(visible.at(-1)?.id ?? '')
    }
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        menu.current?.focus()
      }
    }
    function outside(e: PointerEvent) {
      if (!(e.target as Element).closest('header')) setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    if (open) {
      window.addEventListener('keydown', close)
      window.addEventListener('pointerdown', outside)
    }
    return () => {
      window.removeEventListener('keydown', close)
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [open, lang])
  return (
    <header
      className="header"
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false)
      }}
    >
      <div className="nav-shell flex items-center justify-between">
        <Logo />
        <nav id="mainnav" aria-label={t.navigation} className={'nav-links ' + (open ? 'open' : '')}>
          {t.nav.map((label, i) => (
            <a
              key={sectionIds[i]}
              href={'/#' + sectionIds[i]}
              aria-current={active === sectionIds[i] ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-right flex items-center gap-2">
          <div className="language flex items-center" role="group" aria-label={t.language}>
            <Globe2 size={16} aria-hidden />
            {languages.map((v) => (
              <button key={v} type="button" aria-pressed={lang === v} onClick={() => setLang(v)}>
                {v.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            ref={menu}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mainnav"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
