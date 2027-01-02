import { useState, useEffect, type FormEvent } from 'react'
import {
  Mail,
  MessageCircle,
  Instagram,
  Send,
  Copy,
  CheckCircle2,
  FileText,
  CircleAlert,
  Download,
  Share2,
} from 'lucide-react'
import { siteConfig } from '../config/site'
import type { T } from '../translations'
type Status = 'required' | 'invalidEmail' | 'ready' | 'formSent' | 'formFailed' | 'copied' | 'copyFail'
export function Contact({
  t,
  selectedPlan,
  setSelectedPlan,
}: {
  t: T
  selectedPlan: string
  setSelectedPlan: (v: string) => void
}) {
  const [name, setName] = useState(''),
    [email, setEmail] = useState(''),
    [message, setMessage] = useState(''),
    [submission, setSubmission] = useState(''),
    [status, setStatus] = useState<Status | ''>(''),
    [busy, setBusy] = useState(false)
  const { formEndpoint } = siteConfig
  useEffect(() => {
    setStatus('')
    setSubmission('')
  }, [t, selectedPlan, name, email, message])
  const failed = ['required', 'invalidEmail', 'formFailed', 'copyFail'].includes(status)
  const StatusIcon = failed ? CircleAlert : status === 'ready' ? FileText : CheckCircle2
  async function share() {
    try {
      await navigator.share({ title: 'ASTRA TECH', text: submission })
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) await copy()
    }
  }
  function save() {
    const url = URL.createObjectURL(new Blob([submission], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'ASTRA-request.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const contacts = [
    { name: 'Telegram', icon: Send, link: siteConfig.contacts.telegram },
    { name: 'WhatsApp', icon: MessageCircle, link: siteConfig.contacts.whatsapp },
    { name: 'Instagram', icon: Instagram, link: siteConfig.contacts.instagram },
    {
      name: t.formEmail,
      icon: Mail,
      link: siteConfig.contacts.email ? 'mailto:' + siteConfig.contacts.email : '',
    },
  ]
  const project = selectedPlan
  const projectLabel = project.startsWith('service-')
    ? t.services[Number(project.split('-')[1])]?.title
    : project === 'other'
      ? t.other
      : project
  async function submit(e: FormEvent) {
    e.preventDefault()
    setStatus('')
    setSubmission('')
    if (!name.trim() || !email.trim() || !project || !message.trim()) {
      setStatus('required')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('invalidEmail')
      return
    }
    const form = { name: name.trim(), email: email.trim(), project: projectLabel, message: message.trim() }
    const draft = [
      t.formName + ': ' + form.name,
      t.formEmail + ': ' + form.email,
      t.formProject + ': ' + form.project,
      t.formMessage + ': ' + form.message,
    ].join('\n')
    if (!formEndpoint) {
      setSubmission(draft)
      setStatus('ready')
      return
    }
    setBusy(true)
    try {
      const response = await fetch(formEndpoint, {
        signal: AbortSignal.timeout(15000),
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const body = await response.json()
      if (!response.ok || body.ok !== true) throw Error('submission')
      setStatus('formSent')
      setSubmission('')
    } catch {
      setSubmission(draft)
      setStatus('formFailed')
    } finally {
      setBusy(false)
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(submission)
      setStatus('copied')
    } catch {
      setStatus('copyFail')
    }
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-copy">
        <p className="eyebrow">{t.contactTag}</p>
        <h2>{t.contactTitle}</h2>
        <p className="section-intro">{t.contactIntro}</p>
        <div className="contact-channels" aria-label={t.contacts}>
          {contacts.map((c) => {
            const Icon = c.icon
            const content = (
              <>
                <Icon size={21} />
                <span>{c.name}</span>
                {!c.link && <small>{t.pending}</small>}
              </>
            )
            return c.link ? (
              <a
                key={c.name}
                className="contact-channel"
                href={c.link}
                target={c.icon === Mail ? undefined : '_blank'}
                rel="noopener noreferrer"
              >
                {content}
              </a>
            ) : (
              <div key={c.name} className="contact-channel unavailable">
                {content}
              </div>
            )
          })}
        </div>
      </div>
      <form className="contact-form glass" noValidate onSubmit={submit}>
        <p className="form-info">{formEndpoint ? t.online : t.formNotice}</p>
        <div className="form-grid">
          <label>
            {t.formName}
            <span aria-hidden="true"> *</span>
            <input
              disabled={busy}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.nameHint}
              autoComplete="name"
              maxLength={120}
            />
          </label>
          <label>
            {t.formEmail}
            <span aria-hidden="true"> *</span>
            <input
              disabled={busy}
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailHint}
              autoComplete="email"
              maxLength={180}
            />
          </label>
        </div>
        <label>
          {t.formProject}
          <span aria-hidden="true"> *</span>
          <select
            disabled={busy}
            required
            value={project}
            onChange={(e) => setSelectedPlan(e.target.value)}
          >
            <option value="">{t.select}</option>
            {t.services.map((s, i) => (
              <option value={'service-' + i} key={i}>
                {s.title}
              </option>
            ))}
            {t.plans.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="other">{t.other}</option>
          </select>
        </label>
        <label>
          {t.formMessage}
          <span aria-hidden="true"> *</span>
          <textarea
            disabled={busy}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.messageHint}
            rows={5}
            maxLength={3000}
          />
        </label>
        <button className="button button-primary" type="submit" disabled={busy}>
          {busy ? t.formSending : formEndpoint ? t.sendNow : t.send}
          {formEndpoint ? <Send size={18} /> : <FileText size={18} />}
        </button>
        {status && (
          <p className="form-status" role="status">
            <StatusIcon size={18} />
            {t[status]}
          </p>
        )}
        {submission && (
          <div className="draft">
            <textarea readOnly aria-label={t.copy} value={submission} rows={5} />
            <button className="button button-secondary" type="button" onClick={copy}>
              <Copy size={16} />
              {t.copy}
            </button>
            <button className="button button-secondary" type="button" onClick={save}>
              <Download size={16} />
              {t.save}
            </button>
            {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
              <button type="button" className="button button-secondary" onClick={share}>
                <Share2 size={16} />
                {t.share}
              </button>
            )}
            {siteConfig.contacts.email && (
              <a
                className="button button-secondary"
                href={
                  'mailto:' +
                  siteConfig.contacts.email +
                  '?subject=' +
                  encodeURIComponent('ASTRA TECH') +
                  '&body=' +
                  encodeURIComponent(submission)
                }
              >
                {t.openEmail}
              </a>
            )}
          </div>
        )}
      </form>
    </section>
  )
}
