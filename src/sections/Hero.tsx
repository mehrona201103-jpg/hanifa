import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Mouse, Pause, Play } from 'lucide-react'
import { stars } from '../assets/stars'
import type { T } from '../translations'

export function Hero({ t }: { t: T }) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  return (
    <section id="home" className={'hero ' + (paused ? 'is-paused' : '')}>
      <picture aria-hidden="true" className="orbit">
        <source media="(max-width: 760px)" srcSet="/media/orbit-mobile.webp" />
        <img src="/media/orbit.webp" fetchPriority="high" alt="" />
      </picture>
      <div className="sky" aria-hidden="true">
        {stars.map((style, i) => (
          <i key={i} style={style} />
        ))}
        <span />
        <span />
      </div>
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={typeof window === 'undefined' || reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.62, ease: 'easeOut' }}
        >
          <p className="studio">
            <i />
            {t.studio}
          </p>
          <h1>ASTRA TECH</h1>
          <p className="slogan">{t.slogan}</p>
          <p className="hero-description">{t.hero}</p>
          <div className="hero-buttons flex flex-wrap">
            <a className="button button-primary" href="#services">
              {t.servicesBtn}
              <ArrowDown size={19} />
            </a>
            <a className="button button-secondary" href="#contact">
              {t.start}
              <ArrowUpRight size={20} />
            </a>
          </div>
        </motion.div>
        <div className="hero-footer flex items-center justify-between">
          <a href="#services" className="inline-flex items-center gap-3">
            <Mouse size={21} strokeWidth={1.5} />
            {t.scroll}
          </a>
          {!reduced && (
            <button
              onClick={() => setPaused(!paused)}
              aria-label={paused ? t.play : t.pause}
              title={paused ? t.play : t.pause}
            >
              {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
