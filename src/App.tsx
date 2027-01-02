import { lazy, Suspense } from 'react'
import { Header, Logo, sectionIds } from './components/Header'
import { Home } from './sections/Home'
const DemoPage = lazy(() => import('./pages/Demos').then((m) => ({ default: m.DemoPage })))
import { useLanguage } from './hooks/useLanguage'
export function App() {
  const { t, lang, setLang } = useLanguage()
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const index = ['/demo/fashion', '/demo/restaurant', '/demo/luxury'].indexOf(path)
  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header t={t} lang={lang} setLang={setLang} />
      {path === '/' ? (
        <Home t={t} />
      ) : index >= 0 ? (
        <Suspense
          fallback={
            <main id="main" aria-busy="true" className="section">
              <p>ASTRA TECH</p>
            </main>
          }
        >
          <DemoPage t={t} index={index} />
        </Suspense>
      ) : (
        <main id="main" className="section not-found">
          <span>404</span>
          <h1>{t.notFound}</h1>
          <p>{t.notFoundText}</p>
          <a className="button button-primary" href="/">
            {t.home}
          </a>
        </main>
      )}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <Logo />
            <p>{t.footer}</p>
          </div>
          <nav aria-label={t.navigation}>
            {t.nav.map((x, i) => (
              <a key={i} href={'/#' + sectionIds[i]}>
                {x}
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} ASTRA TECH. {t.rights}
          </span>
          <a href="/#home">{t.up} ↑</a>
        </div>
      </footer>
    </>
  )
}
