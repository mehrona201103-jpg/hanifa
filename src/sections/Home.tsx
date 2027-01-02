import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  Code2,
  PanelsTopLeft,
  Bot,
  Box,
  Check,
  Layers3,
  Lightbulb,
  ShieldCheck,
  WandSparkles,
  ChartNoAxesCombined,
  ArrowUpRight,
} from 'lucide-react'
import { Hero } from './Hero'
import { PortfolioVisual } from '../components/Visuals'
import { Contact } from './Contact'
import type { T } from '../translations'
const serviceIcons = [Code2, PanelsTopLeft, Bot, Box],
  aboutIcons = [Lightbulb, ShieldCheck, WandSparkles, Layers3, ChartNoAxesCombined]
import { routes } from '../config/site'
export function Home({ t }: { t: T }) {
  const [plan, setPlan] = useState('')
  const reduced = useReducedMotion()
  const choose = (v: string) => {
    setPlan(v)
    document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' })
  }
  return (
    <main id="main">
      <Hero t={t} />
      <section id="services" className="section">
        <div className="section-heading">
          <p className="eyebrow">{t.servicesTag}</p>
          <h2>{t.servicesTitle}</h2>
          <p className="section-intro">{t.servicesIntro}</p>
        </div>
        <div className="services-grid">
          {t.services.map((s, i) => {
            const Icon = serviceIcons[i]
            return (
              <article key={i} className="service-card glass">
                <div className="service-icon">
                  <Icon size={28} strokeWidth={1.7} />
                </div>
                <span className="card-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>
                  {s.items.map((x) => (
                    <li key={x}>
                      <span />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </section>
      <section id="portfolio" className="section">
        <div className="section-heading">
          <p className="eyebrow">{t.workTag}</p>
          <h2>{t.workTitle}</h2>
          <p className="section-intro">{t.workIntro}</p>
        </div>
        <div className="portfolio-grid">
          {t.projects.map((p, i) => (
            <article className="portfolio-card glass" key={i}>
              <PortfolioVisual index={i} />
              <div className="portfolio-content">
                <span className="demo-badge" lang="en">
                  DEMO PROJECT
                </span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul className="features">
                  {p.features.map((x) => (
                    <li key={x}>
                      <Check size={15} />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="tech-tags" aria-label={t.tech}>
                  {p.tech.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
                <a className="button button-secondary" href={routes[i + 1]}>
                  {t.view}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="about" className="section about-section">
        <div className="about-copy">
          <p className="eyebrow">{t.aboutTag}</p>
          <h2>{t.aboutTitle}</h2>
          <p className="section-intro">{t.aboutIntro}</p>
          <p className="about-line">{t.aboutLine}</p>
        </div>
        <div className="about-values glass">
          {t.philosophy.map((x, i) => {
            const Icon = aboutIcons[i]
            return (
              <div key={i}>
                <span className="value-icon">
                  <Icon size={22} />
                </span>
                <strong>{x}</strong>
              </div>
            )
          })}
        </div>
      </section>
      <section id="pricing" className="section">
        <div className="section-heading">
          <p className="eyebrow">{t.priceTag}</p>
          <h2>{t.priceTitle}</h2>
          <p className="section-intro">{t.priceIntro}</p>
        </div>
        <div className="pricing-grid">
          {t.plans.map((p, i) => (
            <article className={'price-card glass ' + (i === 1 ? 'featured' : '')} key={i}>
              {i === 1 && <span className="popular">{t.popular}</span>}
              <h3>{p.name.toUpperCase()}</h3>
              <div className="plan-price">
                {i < 3 && <small>{t.from}</small>}
                <strong>{p.price}</strong>
              </div>
              <p>{p.desc}</p>
              <ul>
                {p.items.map((x) => (
                  <li key={x}>
                    <Check size={17} />
                    {x}
                  </li>
                ))}
              </ul>
              <button
                className={'button ' + (i === 1 ? 'button-primary' : 'button-secondary')}
                onClick={() => choose(p.name)}
              >
                {t.choose}
              </button>
            </article>
          ))}
        </div>
        <p className="price-note">{t.priceNote}</p>
      </section>
      <Contact t={t} selectedPlan={plan} setSelectedPlan={setPlan} />
    </main>
  )
}
