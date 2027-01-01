import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import Reveal from './Reveal'
import { BUDGETS, PROJECT_TYPES } from '../data/content'
import { postJson } from '../lib/api'
import PatternWaves from './PatternWaves'
import SplitText from './SplitText'
import WarpText from './WarpText'
import GlassSurface from './GlassSurface'
import '../styles/contact.css'

type Status = 'idle' | 'submitting' | 'success' | 'error'

interface Fields {
  name: string
  email: string
  type: string
  budget: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = {
  name: '',
  email: '',
  type: PROJECT_TYPES[0],
  budget: BUDGETS[1],
  message: '',
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Fields): Errors {
  const errors: Errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please tell us your name.'
  }

  if (!EMAIL.test(values.email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com.'
  }

  if (values.message.trim().length < 12) {
    errors.message = 'A sentence or two about the project helps us reply well.'
  }

  return errors
}

export default function Contact() {
  const uid = useId()

  const [values, setValues] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setValues((current) => ({ ...current, [key]: value }))

    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: undefined }))
    }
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
    <section
      id="contact"
      className="section contact"
      data-tone="milk"
      aria-label="Contact Brina"
    >
      <PatternWaves
        preset="silk"
        color="#1FA575"
        backgroundColor="rgba(0,0,0,0)"
        opacity={0.22}
        interactive
        cursorSize={0.12}
        cursorStrength={0.025}
        className="contact__waves"
      />

      <div className="wrap contact__grid">
        <div className="contact__intro">
          <Reveal>
            <WarpText
              text="Let's create."
              className="section-headline"
              color="#f5f1e9"
              fontSize="clamp(2.5rem, 7vw, 6rem)"
              fontWeight={800}
              warpStrength={0.08}
              speed={0.4}
              intro
            />

            <div className="contact__lead">
              <SplitText
                text="Have an idea, a vision or a problem worth solving? Let's give it shape, purpose, and a digital home."
                tag="span"
                className="contact__lead-text"
                effect="rise"
                splitType="chars"
                delay={50}
                duration={1.25}
                staggerFrom="start"
                trigger="view"
                hoverEffect="lift"
                loop
                loopDelay={1.5}
                mask={false}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
              />
            </div>
          </Reveal>

          <Reveal delay={100} className="contact__direct">

            <a
              className="contact__mail brii"
              href="mailto:brinacodes420@gmail.com"
            >
              brinacodes420@gmail.com
              <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="contact__card-wrap">
          <GlassSurface
            width="100%"
            height="auto"
            borderRadius={28}
            borderWidth={0.015}
            brightness={100}
            opacity={1}
            blur={0}
            backgroundOpacity={0}
            saturation={1}
            className="contact__card"
          >
            {done ? (
              <div className="sent" role="status">
                <span className="sent__tick" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>

                <h3 className="sent__title">
                  Thank you, {values.name.trim().split(' ')[0]}.
                </h3>

                <p>
                  Your note is on its way to the studio. We&rsquo;ll reply
                  to {values.email.trim()} within two working days.
                </p>

                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={reset}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                className="form"
                onSubmit={onSubmit}
                noValidate
              >
                <div className="field">
                  <label htmlFor={`${uid}-name`}>Your name</label>

                  <input
                    id={`${uid}-name`}
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? `${uid}-name-err` : undefined
                    }
                    onChange={(e) => set('name', e.target.value)}
                  />

                  {errors.name && (
                    <p className="field__err" id={`${uid}-name-err`}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-email`}>Email address</label>

                  <input
                    id={`${uid}-email`}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? `${uid}-email-err` : undefined
                    }
                    onChange={(e) => set('email', e.target.value)}
                  />

                  {errors.email && (
                    <p className="field__err" id={`${uid}-email-err`}>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-type`}>Project type</label>

                  <select
                    id={`${uid}-type`}
                    value={values.type}
                    onChange={(e) => set('type', e.target.value)}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-budget`}>Estimated budget</label>

                  <select
                    id={`${uid}-budget`}
                    value={values.budget}
                    onChange={(e) => set('budget', e.target.value)}
                  >
                    {BUDGETS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor={`${uid}-message`}>
                    Tell us about your project
                  </label>

                  <textarea
                    id={`${uid}-message`}
                    rows={4}
                    placeholder="What are you looking to build?"
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? `${uid}-message-err` : undefined
                    }
                    onChange={(e) => set('message', e.target.value)}
                  />

                  {errors.message && (
                    <p className="field__err" id={`${uid}-message-err`}>
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="form__foot">
                  <button
                    type="submit"
                    className="btn btn--emerald"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting'
                      ? 'Sending…'
                      : 'Send enquiry'}
                  </button>

                  <p
                    className="form__note"
                    role="status"
                    aria-live="polite"
                    data-status={status}
                  >
                    {status === 'error'
                      ? 'Something went wrong. Please try again, or email us directly.'
                      : ''}
                  </p>
                </div>
              </form>
            )}
          </GlassSurface>
        </Reveal>
      </div>
    </section>
  )
}