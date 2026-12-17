import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Building2, ChevronDown,
  CircleCheck, Clapperboard, Code2, Globe2, HeartPulse,
  Hotel, Mail, MapPin, Megaphone, Phone, Search, ShoppingBag,
  Users, BriefcaseBusiness, Tv,
} from 'lucide-react'
import { siGoogleads, siMeta, siTiktok, siYoutube } from 'simple-icons'

const services = [
  [Search, 'Google Ads', 'Reach people already searching for what you sell. Track the calls, bookings and sales each campaign generates.'],
  [Megaphone, 'Paid social', 'Test creative, audiences and offers across Meta, TikTok and LinkedIn. Put more of your budget behind the ads that convert.'],
  [MapPin, 'SEO & local search', 'Make it easier to discover your business on Google Search and Maps with useful content and accurate local listings.'],
  [Clapperboard, 'Video & creative', 'Get campaign films, social cutdowns and ad creative planned, filmed and edited around your message.'],
  [Users, 'Influencer marketing', 'Find creators who reach your customers. We manage briefs, approvals and campaign tracking.'],
  [Code2, 'Websites & landing pages', 'Give visitors a clear path from the first click to a booking or purchase with mobile-friendly pages.'],
  [Tv, 'Programmatic & connected TV', 'Reach relevant audiences across websites and streaming TV, with placement and frequency managed in one campaign.'],
]

const industries = [
  [Hotel, 'Hospitality & leisure', 'Turn nearby searches into table reservations, room bookings and visits.'],
  [ShoppingBag, 'Retail & e-commerce', 'Connect product campaigns to the orders that drive profitable growth.'],
  [HeartPulse, 'Health & wellness', 'Help local clients find your services and book their first appointment.'],
  [BriefcaseBusiness, 'B2B & enterprise', 'Reach decision-makers and follow enquiries through to qualified opportunities.'],
  [Building2, 'Property & construction', 'Generate viewing requests and quotes from customers in the areas you serve.'],
  [Globe2, 'Professional services', 'Showcase your expertise and make it easy to arrange an initial consultation.'],
]

const plans = [
  ['Launch', 'For a focused campaign', 'One or two channels, conversion tracking and a monthly performance report.'],
  ['Scale', 'For multi-channel growth', 'Paid and organic search, social and video campaigns with reviews every fortnight.'],
  ['Enterprise', 'For national campaigns', 'A dedicated account lead, live dashboards and quarterly reviews across locations.'],
]

const platforms = [
  ['Google Ads', siGoogleads.path],
  ['Meta', siMeta.path],
  ['LinkedIn'],
  ['TikTok', siTiktok.path],
  ['YouTube', siYoutube.path],
  ['Microsoft', 'M0 0h11v11H0zM13 0h11v11H13zM0 13h11v11H0zM13 13h11v11H13z'],
]

const budgets = ['Under £2,500', '£2,500 – £10,000', '£10,000 – £50,000', '£50,000 – £250,000', 'Over £250,000', 'Not sure yet']
const sizes = ['1–10 employees', '11–50 employees', '51–250 employees', '251–1,000 employees', 'Over 1,000 employees']
const timelines = ['As soon as possible', 'Within 3 months', '3–6 months', 'Just exploring']
const phones = ['+44 7823 586668', '+44 7438 834332']
const email = 'info@deovolante.com'
const endpoint = import.meta.env.VITE_FORM_ENDPOINT || 'https://formspree.io/f/mjywdapy'

function FieldSelect({ label, options, ...props }) {
  return (
    <label>
      {label}
      <select {...props}>
        <option value="">Select</option>
        {options.map(option => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

export default function Home() {
  const [industry, setIndustry] = useState('')
  const [plan, setPlan] = useState('')
  const [activePlan, setActivePlan] = useState('Scale')
  const [activeService, setActiveService] = useState(0)
  const [ServiceIcon, selectedService, selectedServiceDescription] = services[activeService]
  const [details, setDetails] = useState(false)
  const [status, setStatus] = useState('idle')
  const [planTitle, planSubtitle, planDescription] = plans.find(([title]) => title === activePlan)

  async function send(event) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(20000),
      })

      if (!response.ok) throw new Error('Enquiry could not be confirmed')

      form.reset()
      setIndustry('')
      setPlan('')
      setDetails(false)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="dv-home" id="top">
      <style>{homeStyles + homeExperienceStyles + homeSectionStyles}</style>

      <section className="dv-hero" aria-labelledby="dv-title">
        <div className="dv-shell dv-hero-grid">
          <div className="dv-hero-copy" data-aos="fade-up">
            <span className="dv-kicker">UK digital marketing agency</span>
            <h1 id="dv-title">Get found.<br />Get chosen.<br /><em>Grow.</em></h1>
            <p>Turn searches, clicks and views into qualified leads and sales with one UK agency for media, search and creative.</p>
            <div className="dv-actions">
              <a className="dv-btn dv-primary" href="#contact">Book a strategy call <ArrowUpRight size={18} /></a>
              <a className="dv-btn dv-outline" href="#services">Explore services <ArrowDown size={17} /></a>
            </div>
          </div>
          <figure className="dv-hero-photo">
            <img src="/images/piccadilly.webp" alt="Advertising screens above a red bus at Piccadilly Circus, London" fetchPriority="high" />
            <figcaption><MapPin size={15} /> Piccadilly Circus, London</figcaption>
          </figure>
        </div>
      </section>

      <section className="dv-platforms" aria-label="Advertising platforms">
        <div className="dv-shell dv-platform-grid">
          {platforms.map(([name, path]) => (
            <span key={name}>
              {path && (
                <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={path} />
                </svg>
              )}
              {name}
            </span>
          ))}
        </div>
      </section>

      <section className="dv-services-next" id="services" aria-labelledby="dv-services-title">
        <div className="dv-section dv-shell">
          <div className="dv-services-intro" data-aos="fade-up">
            <div>
              <span className="dv-kicker">Our services</span>
              <h2 id="dv-services-title">Get seen.<br /><em>Get the sale.</em></h2>
            </div>
            <p>From the first search to the final click, find the right channels and creative for your next campaign.</p>
          </div>

          <div className="dv-service-picker">
            <div className="dv-service-menu" role="group" aria-label="Explore our services">
              {services.map(([Icon, title], index) => (
                <button
                  key={title}
                  type="button"
                  className="dv-service-choice"
                  aria-pressed={activeService === index}
                  aria-controls="dv-service-preview"
                  onClick={() => setActiveService(index)}
                >
                  <Icon size={19} aria-hidden="true" />
                  <span>{title}</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="dv-service-preview" id="dv-service-preview">
              <div
                className="dv-service-art"
                key={`${selectedService}-art`}
                aria-hidden="true"
              >
                <ServiceIcon size={116} strokeWidth={1.1} />
              </div>
              <div className="dv-preview-copy">
                <div aria-live="polite" aria-atomic="true">
                  <h3>{selectedService}</h3>
                  <p>{selectedServiceDescription}</p>
                </div>
                <Link to="/services/" className="dv-text-link">
                  Explore our services <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dv-about" id="about">
        <div className="dv-shell dv-about-grid">
          <figure className="dv-about-photo" data-aos="fade-up">
            <img src="/img/westminster.jpg" alt="Westminster, London" loading="lazy" width="720" height="540" />
          </figure>
          <div className="dv-about-copy" data-aos="fade-up">
            <span className="dv-kicker">About Deovolante</span>
            <h2>One team for <em>UK brands.</em></h2>
            <p>Our search, social and creative teams work together to turn local interest into bookings and sales. We plan campaigns around what your customers look for and how they buy.</p>
            <Link className="dv-btn dv-primary" to="/about/">Meet the team <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="dv-industries-next" id="industries" aria-labelledby="dv-industries-title">
        <div className="dv-section dv-shell">
          <div className="dv-industries-intro" data-aos="fade-up">
            <span className="dv-kicker">Industries</span>
            <h2 id="dv-industries-title">Built around<br /><em>how people buy.</em></h2>
            <Link to="/industries/" className="dv-text-link">
              Explore industries <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="dv-sector-list">
            {industries.map(([Icon, title, description]) => (
              <a
                href="#contact"
                className="dv-sector-row"
                key={title}
                onClick={() => setIndustry(title)}
                aria-label={`Discuss marketing for ${title}`}
              >
                <Icon size={22} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="dv-sector-arrow">
                  <ArrowUpRight size={20} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="dv-work" id="work">
        <div className="dv-section dv-shell">
          <div className="dv-section-head" data-aos="fade-up">
            <div>
              <span className="dv-kicker">Work with us</span>
              <h2>Find the right <em>level of support.</em></h2>
            </div>
            <Link to="/work-with-us/" className="dv-text-link">Compare plans <ArrowUpRight size={17} /></Link>
          </div>

          <div className="dv-plan-explorer">
            <div role="group" aria-label="Choose a plan to explore" className="dv-plan-options">
              {plans.map(([title]) => (
                <button
                  key={title}
                  type="button"
                  className="dv-plan-option"
                  aria-pressed={activePlan === title}
                  onClick={() => setActivePlan(title)}
                >
                  {title}
                  <ArrowUpRight size={20} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="dv-plan-content">
              <div aria-live="polite" aria-atomic="true">
                <h3>{planSubtitle}</h3>
                <p>{planDescription}</p>
              </div>
              <a className="dv-btn dv-primary" href="#contact" onClick={() => setPlan(planTitle)}>
                Discuss {planTitle} <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="dv-contact" id="contact">
        <div className="dv-section dv-shell dv-contact-grid">
          <div data-aos="fade-up">
            <span className="dv-kicker">Contact us</span>
            <h2>Let’s talk <em>growth.</em></h2>
            <p>Tell us what you’d like to achieve. We’ll get in touch to arrange a strategy call.</p>
            <div className="dv-contact-links">
              <a href={`mailto:${email}`}><Mail size={19} /> {email}</a>
              {phones.map(phone => (
                <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`}><Phone size={18} /> {phone}</a>
              ))}
            </div>
          </div>

          <form
            className="dv-form"
            action={endpoint}
            method="post"
            onSubmit={send}
            onChange={() => status !== 'sending' && setStatus('idle')}
            aria-busy={status === 'sending'}
          >
            <input type="hidden" name="_subject" value="New enquiry from deovolante.com" />
            <input name="_gotcha" className="dv-trap" aria-hidden="true" tabIndex={-1} autoComplete="off" />

            <fieldset disabled={status === 'sending'}>
              <label>Name *
                <input name="name" autoComplete="name" required pattern={'.*\\S.*'} maxLength={120} />
              </label>
              <label>Work email *
                <input type="email" name="email" autoComplete="email" required maxLength={254} />
              </label>
              <label>Company
                <input name="company" autoComplete="organization" maxLength={160} />
              </label>
              <label>Phone
                <input type="tel" name="phone" autoComplete="tel" maxLength={40} />
              </label>

              <FieldSelect
                label="Industry"
                name="type"
                options={[...industries.map(([, title]) => title), 'Other']}
                value={industry}
                onChange={event => setIndustry(event.target.value)}
              />
              <FieldSelect label="Monthly budget" name="budget" options={budgets} />

              <button
                type="button"
                className="dv-details dv-full"
                aria-expanded={details}
                aria-controls="dv-extra-fields"
                onClick={() => setDetails(value => !value)}
              >
                {details ? 'Hide' : 'Add'} company size and timeline <ChevronDown size={16} />
              </button>

              <div className="dv-full dv-extra" id="dv-extra-fields" hidden={!details}>
                <FieldSelect label="Company size" name="size" options={sizes} />
                <FieldSelect label="Timeline" name="timeline" options={timelines} />
              </div>

              {plan && (
                <div className="dv-selected dv-full">
                  <span>Selected plan <strong>{plan}</strong></span>
                  <button type="button" onClick={() => setPlan('')}>Remove</button>
                  <input type="hidden" name="plan" value={plan} />
                </div>
              )}

              <label className="dv-full">Your goals
                <textarea name="message" rows={4} maxLength={4000} placeholder="What would a good result look like?" />
              </label>

              <div className="dv-form-bottom dv-full">
                <small>We’ll only use your details to reply to your enquiry.</small>
                <button type="submit" className="dv-btn dv-primary">
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight size={17} />
                </button>
              </div>
            </fieldset>

            <div role="status">
              {status === 'sent' && <p className="dv-status"><CircleCheck size={19} /> Thanks, we’ve received your enquiry.</p>}
              {status === 'error' && (
                <p className="dv-status">We couldn’t confirm your enquiry. Please retry or email <a href={`mailto:${email}`}>{email}</a>.</p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}

const homeStyles = `
  .dv-home {
    --dv-ink: #152522;
    --dv-muted: #4b5d57;
    --dv-dark: #102822;
    --dv-paper: #f7f7f2;
    --dv-line: #dce3db;
    --dv-accent: #ff9b80;
    --dv-green: #21664c;
    background: var(--dv-paper);
    color: var(--dv-ink);
    font-family: "Inter", system-ui, sans-serif;
  }

  .dv-home *, .dv-home *::before, .dv-home *::after { box-sizing: border-box; }
  .dv-home :is(h1, h2, h3, p, figure) { margin: 0; }
  .dv-home a { color: inherit; text-decoration: none; }
  .dv-home :is(a, button, input, textarea, select):focus-visible { outline: 3px solid #388a6c; outline-offset: 4px; }
  .dv-home section[id] { scroll-margin-top: 96px; }
  .dv-shell { width: min(1240px, calc(100% - 72px)); margin-inline: auto; }
  .dv-section { padding-block: clamp(64px, 9vw, 118px); }
  .dv-home h2 { font-size: clamp(2.2rem, 1.3rem + 3vw, 4.4rem); line-height: 1.02; letter-spacing: -.055em; }
  .dv-home h3 { font-size: 1.25rem; line-height: 1.2; letter-spacing: -.025em; }
  .dv-home p { line-height: 1.65; }
  .dv-home em { color: var(--dv-green); font-style: normal; }

  .dv-home .dv-kicker {
    display: block;
    margin-bottom: 18px;
    font-size: .75rem;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: .13em;
  }

  .dv-home .dv-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: fit-content;
    min-height: 50px;
    padding: 12px 18px;
    border: 1px solid transparent;
    border-radius: 10px;
    font: inherit;
    font-size: .92rem;
    font-weight: 700;
    cursor: pointer;
    transition: background-color .2s, border-color .2s, transform .2s;
  }

  .dv-home .dv-btn:hover { transform: translateY(-2px); }
  .dv-home .dv-primary { background: var(--dv-accent); color: #24211e; }
  .dv-home .dv-primary:hover { background: #ffaf9a; }
  .dv-home .dv-outline { border-color: currentColor; background: transparent; color: inherit; }
  .dv-home .dv-outline:hover { background: #ffffff16; }
  .dv-home .dv-btn:disabled { opacity: .65; cursor: wait; transform: none; }
  .dv-home .dv-text-link { display: inline-flex; align-items: center; gap: 8px; color: var(--dv-green); font-weight: 750; }
  .dv-home .dv-text-link:hover { text-decoration: underline; text-underline-offset: 4px; }

  .dv-hero { background: var(--dv-dark); color: #f8fbf7; }
  .dv-hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 5vw, 80px); align-items: center; padding-block: clamp(38px, 6vw, 84px); }
  .dv-hero h1 { font-size: clamp(3.3rem, 2rem + 4.9vw, 7.4rem); line-height: .96; letter-spacing: -.075em; }
  .dv-hero :is(em, .dv-kicker), .dv-contact :is(em, .dv-kicker) { color: var(--dv-accent); }
  .dv-hero p { color: #d8e6df; max-width: 38ch; margin-top: 22px; font-size: clamp(1rem, 1.5vw, 1.14rem); }
  .dv-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
  .dv-home .dv-hero-photo { position: relative; overflow: hidden; border-radius: 20px; background: #28423b; min-width: 0; }
  .dv-home .dv-hero-photo img { display: block; width: 100%; height: clamp(390px, 45vw, 620px); object-fit: cover; }
  .dv-home .dv-hero-photo figcaption { position: absolute; bottom: 15px; left: 15px; display: flex; align-items: center; gap: 7px; padding: 8px 12px; border-radius: 8px; background: #102822ed; color: #fff; font-size: .8rem; }

  .dv-platforms { background: #fff; border-bottom: 1px solid var(--dv-line); }
  .dv-platform-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; padding-block: 23px; }
  .dv-platform-grid span { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: .9rem; font-weight: 750; }
  .dv-platform-grid svg { flex: none; color: var(--dv-green); }

  .dv-section-head { display: flex; align-items: end; justify-content: space-between; gap: 22px; margin-bottom: 34px; }
  .dv-service-grid, .dv-plan-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .dv-service { min-width: 0; padding: clamp(20px, 2.6vw, 36px); border: 1px solid var(--dv-line); border-radius: 16px; background: #fff; }
  .dv-service-feature { grid-column: span 2; background: #deeee4; }
  .dv-icon { display: inline-grid; flex: none; place-items: center; width: 46px; height: 46px; border-radius: 11px; background: #eaf3ed; color: var(--dv-green); }
  .dv-service-feature .dv-icon { background: #fff; }
  .dv-service h3 { margin-top: 22px; }
  .dv-service p, .dv-industry p { margin-top: 8px; color: var(--dv-muted); max-width: 56ch; }

  .dv-about { background: #e8efe8; }
  .dv-about-grid { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: clamp(24px, 6vw, 88px); padding-block: clamp(44px, 7vw, 86px); }
  .dv-home .dv-about-photo { overflow: hidden; border-radius: 18px; background: #cddbd3; }
  .dv-home .dv-about-photo img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
  .dv-about-copy p { color: var(--dv-muted); margin: 18px 0 24px; max-width: 46ch; }

  .dv-industry-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
  .dv-home .dv-industry { display: grid; grid-template-columns: auto 1fr auto; align-items: start; gap: 14px; padding: 20px; border: 1px solid var(--dv-line); border-radius: 14px; background: #fff; transition: border-color .2s, background-color .2s; }
  .dv-home .dv-industry:hover { border-color: #80aa91; background: #f0f7f1; }
  .dv-industry > svg { color: var(--dv-green); }

  .dv-work { background: #edf2ec; }
  .dv-plan { display: flex; flex-direction: column; align-items: start; gap: 12px; padding: clamp(20px, 3vw, 36px); border-radius: 16px; background: white; border: 1px solid var(--dv-line); }
  .dv-plan > svg { color: var(--dv-green); }
  .dv-plan h3 { font-size: 1.8rem; }
  .dv-plan p { flex: 1; color: var(--dv-muted); }
  .dv-plan .dv-btn { margin-top: 9px; }
  .dv-plan:not(.dv-plan-feature) .dv-outline:hover { background: #edf2ec; }
  .dv-plan-feature { background: var(--dv-dark); color: #fff; }
  .dv-plan-feature p { color: #d8e6df; }
  .dv-plan-feature > svg { color: var(--dv-accent); }

  .dv-contact { background: var(--dv-dark); color: #fff; }
  .dv-contact-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(30px, 6vw, 88px); align-items: start; }
  .dv-contact-grid > div > p { color: #d8e6df; max-width: 34ch; margin-top: 18px; }
  .dv-contact-links { display: grid; gap: 13px; margin-top: 26px; }
  .dv-contact-links a { display: flex; align-items: center; gap: 10px; width: fit-content; }
  .dv-contact-links a:hover { text-decoration: underline; }
  .dv-contact-links svg { color: var(--dv-accent); }

  .dv-home .dv-form { min-width: 0; margin: 0; padding: clamp(18px, 3vw, 34px); background: #fff; color: var(--dv-ink); border-radius: 18px; border: 0; }
  .dv-form fieldset, .dv-extra { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 15px; }
  .dv-form fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
  .dv-extra[hidden], .dv-trap { display: none !important; }
  .dv-full { grid-column: 1 / -1; }
  .dv-form label { display: grid; gap: 7px; font-size: .88rem; font-weight: 700; }
  .dv-home .dv-form :is(input, select, textarea) { width: 100%; min-width: 0; min-height: 46px; padding: 10px 11px; border: 1px solid #cbd7cf; border-radius: 8px; background: #fafbf9; color: var(--dv-ink); font: inherit; font-weight: 400; }
  .dv-home .dv-form textarea { resize: vertical; }
  .dv-details, .dv-selected button { display: inline-flex; align-items: center; gap: 7px; width: fit-content; padding: 4px 0; border: 0; background: transparent; color: var(--dv-green); font: inherit; font-size: .86rem; font-weight: 750; cursor: pointer; }
  .dv-selected { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 12px; border-radius: 8px; background: #eaf3ed; font-size: .9rem; }
  .dv-selected strong { margin-left: 6px; }
  .dv-form-bottom { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  .dv-form-bottom small { color: var(--dv-muted); max-width: 29ch; }
  .dv-home .dv-status { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px; color: var(--dv-ink); }
  .dv-status a { text-decoration: underline; }

  @media (max-width: 900px) {
    .dv-shell { width: min(100% - 40px, 1240px); }
    .dv-service-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .dv-platform-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); row-gap: 18px; }
    .dv-contact-grid { grid-template-columns: 1fr; }
  }

  @media (max-width: 680px) {
    .dv-shell { width: calc(100% - 32px); }
    .dv-hero-grid, .dv-about-grid, .dv-industry-grid, .dv-plan-grid { grid-template-columns: 1fr; }
    .dv-home .dv-hero-photo img { height: clamp(240px, 70vw, 380px); }
    .dv-section-head { flex-direction: column; align-items: start; margin-bottom: 24px; }
    .dv-service-grid { grid-template-columns: 1fr; }
    .dv-service-feature { grid-column: auto; }
    .dv-service h3 { margin-top: 15px; }
    .dv-about-photo { order: 2; }
    .dv-platform-grid span { gap: 5px; font-size: .79rem; }
    .dv-platform-grid svg { width: 16px; height: 16px; }
  }

  @media (max-width: 420px) {
    .dv-form fieldset, .dv-extra { grid-template-columns: 1fr; }
  }

  @media (prefers-reduced-motion: reduce) {
    .dv-home [data-aos] { opacity: 1 !important; transform: none !important; transition: none !important; }
    .dv-home .dv-btn, .dv-home .dv-industry { transition: none; }
    .dv-home .dv-btn:hover { transform: none; }
  }
`

const homeExperienceStyles = `
  html:has(.dv-home) {
    scroll-behavior: smooth;
  }


  .dv-home {
    --dv-dark: #111918;
    --dv-ink: #191e1c;
    --dv-muted: #4f5752;
    --dv-paper: #f8f7f3;
    --dv-line: #d7d9d1;
    --dv-green: #283d33;
    --dv-accent: #ff9b80;
  }

  .dv-home .dv-hero {
    position: relative;
    isolation: isolate;
    display: grid;
    min-height: clamp(640px, 88svh, 1020px);
    width: 100%;
    align-items: end;
    overflow: hidden;
    background: var(--dv-dark);
    color: #fff;
  }

  .dv-home .dv-hero-grid {
    display: block;
    padding-block: clamp(86px, 13vh, 160px) clamp(58px, 11vh, 120px);
  }

  .dv-home .dv-hero-copy {
    position: relative;
    z-index: 2;
    max-width: 740px;
  }

  .dv-home .dv-hero-photo {
    position: absolute;
    inset: 0;
    border-radius: 0;
    background: var(--dv-dark);
  }

  .dv-home .dv-hero-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 48%;
  }

  .dv-home .dv-hero-photo::after {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(90deg, #0c1312e8 0%, #0c1312a6 40%, #0c131226 75%),
      linear-gradient(0deg, #0c1312c2 0%, transparent 55%);
  }

  .dv-home .dv-hero h1 {
    font-size: clamp(4rem, 2rem + 6.6vw, 9.5rem);
    line-height: .88;
    letter-spacing: -.085em;
  }

  .dv-home .dv-hero p {
    margin-top: 25px;
    color: #f0f1ec;
    max-width: 43ch;
  }

  .dv-home .dv-hero-photo figcaption {
    z-index: 1;
    right: max(20px, calc((100vw - 1240px) / 2));
    bottom: 24px;
    left: auto;
    padding: 0;
    background: transparent;
    border-radius: 0;
    text-shadow: 0 1px 5px #000;
  }

  .dv-home .dv-btn {
    border-radius: 999px;
    padding-inline: 22px;
  }

  .dv-home .dv-platforms {
    background: var(--dv-paper);
  }

  .dv-home .dv-platform-grid {
    padding-block: 25px;
  }

  .dv-home .dv-section-head {
    margin-bottom: 42px;
  }

  .dv-service-list {
    border-top: 1px solid var(--dv-line);
  }

  .dv-service-row {
    border-bottom: 1px solid var(--dv-line);
    transition: background-color .2s;
  }

  .dv-service-row:is(:hover, .is-open) {
    background: #eeeee7;
  }

  .dv-home .dv-service-trigger {
    display: grid;
    grid-template-columns: 28px minmax(0, 1fr) 22px;
    align-items: center;
    gap: clamp(12px, 2.6vw, 32px);
    width: 100%;
    padding: clamp(18px, 2.6vw, 30px) clamp(12px, 2.7vw, 30px);
    border: 0;
    background: transparent;
    color: var(--dv-ink);
    text-align: left;
    font: inherit;
    font-size: clamp(1.2rem, .85rem + 1.15vw, 2rem);
    font-weight: 650;
    letter-spacing: -.04em;
  }

  .dv-service-trigger svg:last-child {
    transition: transform .2s;
  }

  .dv-service-row.is-open .dv-service-trigger svg:last-child {
    transform: rotate(180deg);
  }

  .dv-service-panel {
    padding: 0 18px 26px clamp(54px, 7vw, 90px);
  }

  .dv-service-panel p {
    max-width: 62ch;
    margin-bottom: 12px;
    color: var(--dv-muted);
  }

  .dv-home .dv-about {
    background: #ebece4;
  }

  .dv-home .dv-about-grid {
    width: min(1440px, 100%);
    padding-block: 0;
    gap: 0;
    grid-template-columns: 1.12fr 1fr;
  }

  .dv-home .dv-about-photo {
    align-self: stretch;
    border-radius: 0;
  }

  .dv-home .dv-about-photo img {
    height: 100%;
    min-height: 430px;
    aspect-ratio: auto;
  }

  .dv-about-copy {
    padding: clamp(30px, 7vw, 96px);
  }

  .dv-home .dv-industry-grid {
    column-gap: clamp(20px, 5vw, 64px);
    row-gap: 0;
  }

  .dv-home .dv-industry {
    grid-template-columns: 28px minmax(0, 1fr) 20px;
    align-items: start;
    gap: 16px;
    padding: 24px 0;
    border: 0;
    border-top: 1px solid var(--dv-line);
    border-radius: 0;
    background: transparent;
  }

  .dv-home .dv-industry .dv-icon {
    width: auto;
    height: auto;
    border-radius: 0;
    background: transparent;
  }

  .dv-home .dv-industry > svg {
    transition: transform .2s;
  }

  .dv-home .dv-industry:is(:hover, :focus-visible) h3 {
    text-decoration: underline;
    text-underline-offset: 5px;
  }

  .dv-home .dv-industry:hover > svg {
    transform: translate(3px, -3px);
  }

  .dv-home .dv-work {
    background: #edece5;
  }

  .dv-plan-explorer {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr);
    gap: clamp(20px, 6vw, 84px);
    align-items: center;
    border-block: 1px solid var(--dv-line);
  }

  .dv-plan-options {
    display: grid;
  }

  .dv-home .dv-plan-option {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    min-height: 70px;
    padding: 12px 16px;
    border: 0;
    border-bottom: 1px solid var(--dv-line);
    background: transparent;
    color: var(--dv-ink);
    text-align: left;
    font: inherit;
    font-size: clamp(1.2rem, 2.5vw, 2rem);
    font-weight: 700;
    letter-spacing: -.04em;
  }

  .dv-home .dv-plan-option:last-child {
    border-bottom: 0;
  }

  .dv-home .dv-plan-option:hover {
    background: #e4e5db;
  }

  .dv-home .dv-plan-option[aria-pressed="true"] {
    background: var(--dv-accent);
    color: #211d1b;
  }

  .dv-plan-content {
    padding-block: 26px;
  }

  .dv-plan-content h3 {
    font-size: clamp(1.6rem, 3.5vw, 3.2rem);
    letter-spacing: -.055em;
  }

  .dv-plan-content p {
    max-width: 43ch;
    margin: 12px 0 18px;
    color: var(--dv-muted);
  }

  .dv-home .dv-form {
    padding: 0;
    border-radius: 0;
    background: transparent;
    color: #fff;
  }

  .dv-home .dv-form :is(input, select, textarea):not([type="hidden"]) {
    padding: 10px 4px;
    border: 0;
    border-bottom: 1px solid #83938b;
    border-radius: 0;
    background: transparent;
    color: #fff;
    color-scheme: dark;
  }

  .dv-home .dv-form :is(input, textarea)::placeholder {
    color: #bfc9c3;
  }

  .dv-home .dv-form select option {
    background: var(--dv-dark);
    color: #fff;
  }

  .dv-home .dv-form :is(input, select, textarea):focus {
    border-bottom-color: var(--dv-accent);
  }

  .dv-home .dv-form-bottom small,
  .dv-home .dv-status {
    color: #e1e8e3;
  }

  .dv-home .dv-details,
  .dv-home .dv-selected button {
    color: var(--dv-accent);
  }

  .dv-home .dv-selected {
    padding-inline: 0;
    border-bottom: 1px solid #83938b;
    border-radius: 0;
    background: transparent;
  }

  .dv-home :is(.dv-hero, .dv-contact) :is(a, button, input, select, textarea):focus-visible {
    outline-color: var(--dv-accent);
  }

  @media (max-width: 680px) {
    .dv-home .dv-hero {
      min-height: max(590px, 82svh);
    }

    .dv-home .dv-hero-grid {
      padding-block: 80px 75px;
    }

    .dv-home .dv-hero h1 {
      font-size: clamp(3.5rem, 13vw, 5.5rem);
    }

    .dv-home .dv-hero-photo img {
      object-position: 62% center;
    }

    .dv-home .dv-hero-photo::after {
      background: linear-gradient(0deg, #0c1312f2 0%, #0c1312a6 46%, #0c131226 100%);
    }

    .dv-home .dv-hero-photo figcaption {
      right: 16px;
      bottom: 16px;
    }

    .dv-home .dv-about-grid,
    .dv-plan-explorer {
      grid-template-columns: 1fr;
    }

    .dv-home .dv-about-photo {
      order: 0;
    }

    .dv-home .dv-about-photo img {
      min-height: 0;
      height: auto;
      aspect-ratio: 16 / 10;
    }

    .dv-about-copy {
      padding: 38px 16px 48px;
    }

    .dv-plan-explorer {
      gap: 0;
    }

    .dv-plan-options {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .dv-home .dv-plan-option,
    .dv-home .dv-plan-option:last-child {
      min-height: 52px;
      padding: 8px;
      font-size: clamp(.8rem, 3.45vw, 1rem);
      border-bottom: 1px solid var(--dv-line);
    }

    .dv-plan-option svg {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    html:has(.dv-home) { scroll-behavior: auto; }
    .dv-home :is(.dv-service-row, .dv-service-trigger svg, .dv-industry > svg) {
      transition: none;
    }
  }
`

const homeSectionStyles = `
  .dv-services-next {
    background: #151716;
    color: #f7f5ec;
    --dv-accent: #ff9b80;
  }

  .dv-services-intro {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(220px, 30ch);
    align-items: end;
    gap: 24px;
    margin-bottom: clamp(28px, 5vw, 58px);
  }

  .dv-services-intro h2,
  .dv-industries-intro h2 {
    font-size: clamp(3rem, 2rem + 4vw, 6.6rem);
    line-height: .94;
    letter-spacing: -.075em;
  }

  .dv-services-intro em { color: var(--dv-accent); }
  .dv-services-intro p { color: #c8cbc4; }

  .dv-service-picker {
    display: grid;
    grid-template-columns: minmax(240px, .9fr) minmax(0, 1.25fr);
    border-block: 1px solid #434743;
  }

  .dv-home .dv-service-choice {
    display: grid;
    grid-template-columns: 22px minmax(0, 1fr) 18px;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 64px;
    padding: 12px 16px;
    border: 0;
    border-bottom: 1px solid #434743;
    background: transparent;
    color: #f7f5ec;
    text-align: left;
    font: inherit;
    font-size: clamp(.95rem, 1.4vw, 1.18rem);
    font-weight: 650;
    transition: background-color .2s, color .2s;
  }

  .dv-home .dv-service-choice:last-child { border-bottom: 0; }
  .dv-home .dv-service-choice:hover { background: #282d28; }
  .dv-home .dv-service-choice[aria-pressed="true"] {
    background: var(--dv-accent);
    color: #211915;
  }

  .dv-home .dv-services-next :is(button, a):focus-visible {
    outline-color: var(--dv-accent);
    outline-offset: -4px;
  }

  .dv-service-preview {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: end;
    min-height: 360px;
    overflow: hidden;
    border-left: 1px solid #434743;
    padding: clamp(22px, 4vw, 50px);
    background: #202320;
  }

  .dv-service-art {
    position: absolute;
    z-index: -1;
    top: 0;
    right: 0;
    display: grid;
    place-items: center;
    width: clamp(150px, 23vw, 310px);
    height: clamp(140px, 19vw, 235px);
    overflow: hidden;
    color: var(--dv-accent);
    background-image: radial-gradient(#ff9b8059 1px, transparent 1px);
    background-size: 14px 14px;
    mask-image: linear-gradient(205deg, #000 60%, transparent 95%);
    animation: dv-service-enter .32s ease-out both;
  }

  .dv-service-art svg {
    width: clamp(64px, 10vw, 116px);
    height: auto;
  }

  @keyframes dv-service-enter {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .dv-preview-copy h3 {
    max-width: 19ch;
    font-size: clamp(1.9rem, 3.5vw, 3.6rem);
    letter-spacing: -.055em;
  }

  .dv-preview-copy p {
    max-width: 46ch;
    margin: 12px 0 20px;
    color: #d2d6ce;
  }

  .dv-home .dv-preview-copy .dv-text-link { color: var(--dv-accent); }

  .dv-industries-next { background: #f8f7f3; }

  .dv-home .dv-industries-next > .dv-shell {
    display: grid;
    grid-template-columns: minmax(220px, .76fr) minmax(0, 1.24fr);
    align-items: start;
    gap: clamp(24px, 5vw, 78px);
  }

  .dv-industries-intro .dv-text-link { margin-top: 24px; }
  .dv-sector-list { border-top: 1px solid var(--dv-line); }

  .dv-home .dv-sector-row {
    display: grid;
    grid-template-columns: 24px minmax(0, 1fr) 38px;
    align-items: center;
    gap: 6px 14px;
    padding: 18px 10px;
    border-bottom: 1px solid var(--dv-line);
    transition: background-color .2s;
  }

  .dv-home .dv-sector-row:is(:hover, :focus-visible) { background: #ffe4d9; }
  .dv-sector-row > svg { color: var(--dv-green); }
  .dv-sector-row h3 { font-size: clamp(1.1rem, 2vw, 1.55rem); }
  .dv-sector-row p {
    grid-column: 2;
    color: var(--dv-muted);
    font-size: .92rem;
  }

  .dv-sector-arrow {
    grid-column: 3;
    grid-row: 1 / span 2;
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1px solid var(--dv-line);
    border-radius: 50%;
    transition: background-color .2s, border-color .2s;
  }

  .dv-sector-row:is(:hover, :focus-visible) .dv-sector-arrow {
    background: var(--dv-accent);
    border-color: var(--dv-accent);
  }

  @media (max-width: 800px) {
    .dv-services-intro,
    .dv-home .dv-industries-next > .dv-shell {
      grid-template-columns: 1fr;
    }

    .dv-services-intro p { max-width: 42ch; }
  }

  @media (max-width: 640px) {
    .dv-service-picker { display: flex; flex-direction: column; }

    .dv-service-menu {
      display: flex;
      overflow-x: auto;
      scroll-snap-type: x proximity;
    }

    .dv-home .dv-service-choice {
      display: flex;
      flex: 0 0 auto;
      width: auto;
      min-height: 51px;
      border-bottom: 0;
      border-right: 1px solid #434743;
      white-space: nowrap;
      scroll-snap-align: start;
    }

    .dv-service-choice svg:last-child { display: none; }

    .dv-service-preview {
      min-height: 340px;
      border-left: 0;
      border-top: 1px solid #434743;
      padding-top: 135px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .dv-service-art { animation: none; }
    .dv-home :is(.dv-service-choice, .dv-sector-row, .dv-sector-arrow) {
      transition: none;
    }
  }
`
