import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import Character from './Character'
import Reveal from './Reveal'
import { BUDGETS, PROJECT_TYPES } from '../data/content'
import { postJson } from '../lib/api'
import PatternWaves from './PatternWaves'
import RotatingText from '../components/RotatingText';

type Status = 'idle' | 'submitting' | 'success' | 'error'

interface Fields {
  name: string
  email: string
  type: string
  budget: string
  message: string
}
type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { name: '', email: '', type: PROJECT_TYPES[0], budget: BUDGETS[1], message: '' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Fields): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please tell us your name.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email, like name@example.com.'
  if (values.message.trim().length < 12) errors.message = 'A sentence or two about the project helps us reply well.'
  return errors
}

export default function Contact() {
  const uid = useId()
  const [values, setValues] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('submitting')
    try {
      await postJson('/contact', values)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setErrors({})
    setStatus('idle')
  }

  const done = status === 'success'

  return (
    <section id="contact" className="section contact" data-tone="milk" aria-labelledby="contact-title">
    <PatternWaves
      preset="silk"
      color="#1FA575"
      backgroundColor="rgba(0,0,0,0)"
      opacity={0.22}
      interactive={true}
      cursorSize={0.12}
      cursorStrength={0.025}
      className="faq__waves"
    />
      <div className="wrap contact__grid">
        <div className="contact__intro">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              Let's create something worth keeping
            </p>
            <h2 className="contact__title" id="contact-title">
              Ideas deserve to become <em>something real.</em>
            </h2>
            <p className="head__lead">
              <span className="contact__eyebrow-static">HAVE</span>
          <RotatingText
            texts={[
              "𝐚𝐧 𝐢𝐝𝐞𝐚",
              "𝐚 𝐯𝐢𝐬𝐢𝐨𝐧?",
              "𝐚 𝐩𝐫𝐨𝐛𝐥𝐞𝐦 𝐰𝐨𝐫𝐭𝐡 𝐬𝐨𝐥𝐯𝐢𝐧𝐠?"
            ]}
            effect="blur"
            direction="up"
            highlight
            highlightColor= { "#35D99A" }
            rotationInterval={2600}
            staggerDuration={0.02}
            auto
            loop
            mainClassName="contact__eyebrow-rotating"
          />
        </p>
          </Reveal>

                𝐋𝐞𝐭'𝐬 𝐠𝐢𝐯𝐞 𝐢𝐭 𝐬𝐡𝐚𝐩𝐞, 𝐩𝐮𝐫𝐩𝐨𝐬𝐞, 𝐚𝐧𝐝 𝐚 𝐝𝐢𝐠𝐢𝐭𝐚𝐥 𝐡𝐨𝐦𝐞.
          <Reveal delay={100} className="contact__direct">
            <a className="contact__mail" href="mailto:b̲r̲i̲n̲a̲c̲o̲d̲e̲s̲4̲2̲0̲@̲g̲m̲a̲i̲l̲.̲c̲o̲m̲">
              b̲r̲i̲n̲a̲c̲o̲d̲e̲s̲4̲2̲0̲@̲g̲m̲a̲i̲l̲.̲c̲o̲m̲
              <span aria-hidden="true"> ↗</span>
            </a>
          </Reveal>

          <div className="contact__char" aria-hidden="false">
            <Character className="stage--sm" />
          </div>
        </div>

        <Reveal delay={120} className="contact__card-wrap">
          <div className="panel contact__card">
            {done ? (
              <div className="sent" role="status">
                <span className="sent__tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="sent__title">Thank you, {values.name.trim().split(' ')[0]}.</h3>
                <p>
                  Your note is on its way to the studio. We&rsquo;ll reply to {values.email.trim()} within two working
                  days.
                </p>
                <button type="button" className="btn btn--ghost" onClick={reset}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit} noValidate>
                <div className="field">
                  <input
                    id={`${uid}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder='Your Name'
                    className='brii'
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                    onChange={(e) => set('name', e.target.value)}
                  />
                  {errors.name ? (
                    <p className="field__err" id={`${uid}-name-err`}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <input
                    id={`${uid}-email`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Your Email"
                    className="brii"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                    onChange={(e) => set('email', e.target.value)}
                  />
                  {errors.email ? (
                    <p className="field__err" id={`${uid}-email-err`}>
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-budget`}>Budget</label>
                  <select id={`${uid}-budget`} value={values.budget} onChange={(e) => set('budget', e.target.value)}>
                    {BUDGETS.map((budget) => (
                      <option key={budget}>{budget}</option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-message`}>About the project</label>
                  <textarea
                    id={`${uid}-message`}
                    rows={4}
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? `${uid}-message-err` : undefined}
                    onChange={(e) => set('message', e.target.value)}
                  />
                  {errors.message ? (
                    <p className="field__err" id={`${uid}-message-err`}>
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="form__foot">
                  <button type="submit" className="btn btn--emerald" disabled={status === 'submitting'}>
                    {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
                  </button>
                  <p className="form__note" role="status" aria-live="polite" data-status={status}>
                    {status === 'error' ? 'Something went wrong. Please try again, or email us directly.' : ''}
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
