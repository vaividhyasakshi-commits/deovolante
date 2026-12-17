import { useState } from 'react'
import { Mail, Phone, ChevronDown, CircleCheck, MessageCircle } from 'lucide-react'
import { budgets, sizes, timelines, sectors, phones, email } from '../data/content'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT || 'https://formspree.io/f/mjywdapy'

function Select({ label, items, ...props }) {
  return (
    <label>
      {label}
      <span className="select">
        <select {...props}>
          <option value="">Select</option>
          {items.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <ChevronDown size={17} />
      </span>
    </label>
  )
}

export default function ContactSection({
  Heading = 'h2',
  industry = '',
  setIndustry,
  plan = '',
  setPlan,
}) {
  const [status, setStatus] = useState('idle')
  const [details, setDetails] = useState(false)

  async function send(e) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(20000),
      })
      if (!res.ok) throw new Error('Unconfirmed enquiry')
      form.reset()
      setPlan?.('')
      setIndustry('')
      setDetails(false)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact section" id="contact">
      <div className="wrap split">
        <div>
          <div className="eyebrow">Contact us</div>
          <Heading className="section-heading">
            Let’s talk <em>growth.</em>
          </Heading>
          <p>Tell us what you’d like to achieve. We’ll get in touch to arrange a strategy call.</p>
          <div className="direct">
            <a href={'mailto:' + email}>
              <Mail />
              {email}
            </a>
            {phones.map((phone) => (
              <a key={phone} href={'tel:' + phone.replaceAll(' ', '')}>
                <Phone />
                {phone}
              </a>
            ))}
          </div>
        </div>
        <form
          action={endpoint}
          method="post"
          onSubmit={send}
          onChange={() => status !== 'sending' && setStatus('idle')}
        >
          <input type="hidden" name="_subject" value="New enquiry from deovolante.com" />
          <input
            name="_gotcha"
            className="trap"
            aria-hidden="true"
            tabIndex={-1}
            autoComplete="off"
          />
          <fieldset disabled={status === 'sending'}>
            <label>
              Name *
              <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength="120" />
            </label>
            <label>
              Work email *
              <input type="email" name="email" autoComplete="email" required maxLength="254" />
            </label>
            <label>
              Company
              <input name="company" autoComplete="organization" maxLength="160" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" autoComplete="tel" maxLength="40" />
            </label>
            <Select
              label="Industry"
              name="type"
              items={[...sectors.map((s) => s[0]), 'Other']}
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
            />
            <Select label="Monthly budget" name="budget" items={budgets} />
            <button
              type="button"
              className="details-toggle full"
              aria-expanded={details}
              aria-controls="extras"
              onClick={() => setDetails(!details)}
            >
              {details ? 'Hide' : 'Add'} company size and timeline <ChevronDown size={16} />
            </button>
            <div className="extra full" id="extras" hidden={!details}>
              <Select name="size" items={sizes} label="Company size" />
              <Select name="timeline" items={timelines} label="Timeline" />
            </div>
            {plan && (
              <label className="full">
                Selected plan
                <span className="plan-choice">
                  {plan}
                  <button type="button" onClick={() => setPlan?.('')}>
                    Remove
                  </button>
                </span>
                <input type="hidden" name="plan" value={plan} />
              </label>
            )}
            <label className="full">
              Your goals
              <textarea
                rows="3"
                name="message"
                maxLength="4000"
                placeholder="What would a good result look like?"
              />
            </label>
            <div className="full form-bottom">
              <small>We’ll only use your details to reply to your enquiry.</small>
              <button className="button primary" type="submit">
                <MessageCircle size={17} />
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
              </button>
            </div>
          </fieldset>
          <div role="status">
            {status === 'sent' && (
              <p className="notice">
                <CircleCheck size={19} />
                Thanks, we’ve received your enquiry.
              </p>
            )}
            {status === 'error' && (
              <p className="notice">
                We couldn’t confirm your enquiry. Please retry or email{' '}
                <a href={'mailto:' + email}>{email}</a>.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  )
}
