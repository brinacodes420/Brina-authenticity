import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import Character from './Character'
import Reveal from './Reveal'
import { BUDGETS, PROJECT_TYPES } from '../data/content'
import { postJson } from '../lib/api'
import PatternWaves from './PatternWaves'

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
              Start a project
            </p>
            <h2 className="contact__title" id="contact-title">
              Let&rsquo;s make something <em>worth keeping.</em>
            </h2>
            <p className="head__lead">
              Tell us what you&rsquo;re building. We take on a small number of projects at a time, so each gets our full attention.
            </p>
          </Reveal>

          <Reveal delay={100} className="contact__direct">
            <a className="contact__mail" href="mailto:hello@brina.studio">
              hello@brina.studio
            </a>
            <span className="status">
              <i aria-hidden="true" />
              Booking new projects
            </span>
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
                  <label htmlFor={`${uid}-name`}>Your name</label>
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
                  <label htmlFor={`${uid}-email`}>Email</label>
                  <input
                    id={`${uid}-email`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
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

                <fieldset className="field field--chips">
                  <legend>What do you need?</legend>
                  <div className="chips">
                    {PROJECT_TYPES.map((type) => (
                      <label key={type} className="pill">
                        <input
                          type="radio"
                          name={`${uid}-type`}
                          value={type}
                          checked={values.type === type}
                          onChange={() => set('type', type)}
                        />
                        <span>{type}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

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
