import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Minus, Plus } from 'lucide-react'
import Contact from '../sections/ContactSection'

const sectors = [
  {
    name: 'Hospitality & leisure',
    outcome: 'More reservations and visits',
    headline: 'Fill the quieter slots.',
    description: 'Reach people looking for somewhere to eat, stay or spend the weekend. Promote the dates, offers and experiences you have room to sell.',
    channels: ['Google Maps', 'Google Ads', 'Paid social'],
    measure: 'Reservations, room enquiries and calls.',
  },
  {
    name: 'Retail & e-commerce',
    outcome: 'More orders from the right products',
    headline: 'Turn product discovery into orders.',
    description: 'Build campaigns around the products customers are looking for. Use product feeds, search and creative that make it easy to go from browsing to buying.',
    channels: ['Shopping campaigns', 'Paid social', 'Product creative'],
    measure: 'Orders, cost per purchase and revenue by campaign.',
  },
  {
    name: 'Health & wellness',
    outcome: 'More first appointments',
    headline: 'Make it easier to book the first visit.',
    description: 'Help people nearby compare your services, find the right location and understand what to expect before they book.',
    channels: ['Local SEO', 'Google Ads', 'Landing pages'],
    measure: 'Appointment bookings, calls and enquiries.',
  },
  {
    name: 'B2B & enterprise',
    outcome: 'More qualified sales conversations',
    headline: 'Reach the people behind the buying decision.',
    description: 'Focus campaigns on the businesses you want to work with. Give decision-makers a clear reason to request a demo, arrange a call or share a brief.',
    channels: ['LinkedIn campaigns', 'Paid search', 'Conversion tracking'],
    measure: 'Qualified enquiries, booked demos and sales opportunities.',
  },
  {
    name: 'Property & construction',
    outcome: 'More viewing and quote requests',
    headline: 'Capture demand where you actually operate.',
    description: 'Build campaigns around the locations, developments and services you cover. Give customers a direct route to request a viewing or quote.',
    channels: ['Local search', 'Google Ads', 'Location landing pages'],
    measure: 'Viewing requests, quote enquiries and calls.',
  },
  {
    name: 'Professional services',
    outcome: 'More initial consultations',
    headline: 'Be visible when people need your expertise.',
    description: 'Make your specialist services easy to find and understand. Build landing pages that help potential clients decide whether to arrange a consultation.',
    channels: ['SEO', 'Google Ads', 'Service landing pages'],
    measure: 'Consultation bookings and qualified enquiries.',
  },
]

export default function Industries() {
  const [activeSector, setActiveSector] = useState(sectors[0].name)
  const [industry, setIndustry] = useState('')
  const [plan, setPlan] = useState('')

  return (
    <div className="dv-ind-page">
      <style>{industryStyles}</style>

      <section className="dv-ind-hero dv-photo-hero" aria-labelledby="dv-ind-title">
        <img className="dv-photo-hero-image" src="/img/bridge.jpg" alt="" fetchPriority="high" />
        <div className="dv-ind-shell dv-ind-hero-inner">
          <div data-aos="fade-up">
            <p className="dv-ind-label">Industries</p>
            <h1 id="dv-ind-title">How does your<br />market buy?</h1>
          </div>

          <div className="dv-ind-hero-side" data-aos="fade-up">
            <p>
              A table booking, a first consultation and a national sales enquiry
              each start differently. We build the campaign around the action
              your customer needs to take.
            </p>
            <a className="dv-ind-cta" href="#industry-explorer">
              Find your industry <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="dv-ind-directory dv-ind-shell"
        id="industry-explorer"
        aria-labelledby="dv-ind-directory-title"
      >
        <div className="dv-ind-directory-head" data-aos="fade-up">
          <h2 id="dv-ind-directory-title">Explore by industry.</h2>
          <p>Choose a sector to see where we’d focus and what we’d measure.</p>
        </div>

        <div className="dv-ind-rows">
          {sectors.map(({ name, outcome, headline, description, channels, measure }, index) => {
            const expanded = activeSector === name
            const triggerId = `dv-ind-trigger-${index}`
            const panelId = `dv-ind-panel-${index}`

            return (
              <article className="dv-ind-row" key={name}>
                <h3>
                  <button
                    className="dv-ind-trigger"
                    type="button"
                    id={triggerId}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setActiveSector(expanded ? '' : name)}
                  >
                    <span className="dv-ind-name">{name}</span>
                    <span className="dv-ind-outcome">{outcome}</span>
                    <span className="dv-ind-toggle" aria-hidden="true">
                      {expanded ? <Minus size={20} /> : <Plus size={20} />}
                    </span>
                  </button>
                </h3>

                <div
                  className="dv-ind-panel"
                  id={panelId}
                  aria-labelledby={triggerId}
                  hidden={!expanded}
                >
                  <div className="dv-ind-panel-copy">
                    <h4>{headline}</h4>
                    <p>{description}</p>
                    <a
                      className="dv-ind-cta"
                      href="#contact"
                      onClick={() => setIndustry(name)}
                    >
                      Discuss this sector <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </div>

                  <dl className="dv-ind-facts">
                    <div>
                      <dt>Channels we’d consider</dt>
                      <dd>
                        <ul>
                          {channels.map(channel => <li key={channel}>{channel}</li>)}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt>What we’d measure</dt>
                      <dd>{measure}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            )
          })}
        </div>

        <p className="dv-ind-other">
          Work in another sector?{' '}
          <a href="#contact" onClick={() => setIndustry('Other')}>
            Tell us what you do <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </p>
      </section>

      <Contact
        industry={industry}
        setIndustry={setIndustry}
        plan={plan}
        setPlan={setPlan}
      />
    </div>
  )
}

const industryStyles = `
  .dv-ind-page {
    --ind-paper: #f8f7f3;
    --ind-ink: #181a17;
    --ind-coral: #ff9b80;
    --ind-line: #d4d6ce;
    background: var(--ind-paper);
    color: var(--ind-ink);
  }

  .dv-ind-page .dv-ind-shell {
    width: min(1240px, calc(100% - 64px));
    margin-inline: auto;
  }

  .dv-ind-page :is(.dv-ind-hero, .dv-ind-directory) :is(h1, h2, h3, h4, p, dl, dd, ul) {
    margin: 0;
  }

  .dv-ind-page #industry-explorer,
  .dv-ind-page #contact {
    scroll-margin-top: 100px;
  }

  .dv-ind-hero {
    background: var(--ind-coral);
    padding-block: clamp(68px, 11vw, 145px);
  }

  .dv-ind-hero-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(210px, 30ch);
    align-items: end;
    gap: clamp(22px, 4vw, 55px);
  }

  .dv-ind-page .dv-ind-label {
    margin-bottom: 19px;
    font-size: .76rem;
    font-weight: 800;
    letter-spacing: .13em;
    text-transform: uppercase;
  }

  .dv-ind-page .dv-ind-hero h1 {
    font-size: clamp(3.55rem, 2rem + 5.8vw, 8.5rem);
    font-weight: 800;
    line-height: .88;
    letter-spacing: -.085em;
  }

  .dv-ind-hero-side p {
    max-width: 36ch;
    line-height: 1.55;
    font-size: 1.05rem;
  }

  .dv-ind-page .dv-ind-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: fit-content;
    min-height: 48px;
    margin-top: 22px;
    padding: 10px 17px;
    border: 1px solid transparent;
    border-radius: 999px;
    background: var(--ind-ink);
    color: #fff;
    font-size: .92rem;
    font-weight: 750;
    text-decoration: none;
    transition: transform .2s ease, background-color .2s ease;
  }

  .dv-ind-page .dv-ind-cta:hover {
    transform: translateY(-2px);
    background: #34392e;
  }

  .dv-ind-directory {
    padding-block: clamp(54px, 8vw, 105px);
  }

  .dv-ind-directory-head {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 18px;
    margin-bottom: 28px;
  }

  .dv-ind-page .dv-ind-directory-head h2 {
    font-size: clamp(2.15rem, 1.1rem + 3.6vw, 5rem);
    line-height: .98;
    letter-spacing: -.07em;
  }

  .dv-ind-directory-head p {
    max-width: 36ch;
    color: #51594f;
    line-height: 1.55;
  }

  .dv-ind-rows { border-top: 1px solid var(--ind-line); }
  .dv-ind-row { border-bottom: 1px solid var(--ind-line); }
  .dv-ind-page .dv-ind-row h3 { font: inherit; }

  .dv-ind-page .dv-ind-trigger {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, .58fr) 42px;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 84px;
    padding: 14px 12px;
    border: 0;
    background: transparent;
    color: var(--ind-ink);
    font: inherit;
    text-align: left;
    transition: background-color .2s ease;
  }

  .dv-ind-page .dv-ind-trigger:hover { background: #eeeee7; }
  .dv-ind-page .dv-ind-trigger[aria-expanded="true"] { background: var(--ind-coral); }

  .dv-ind-name {
    font-size: clamp(1.3rem, .95rem + 1.5vw, 2.35rem);
    font-weight: 750;
    line-height: 1.05;
    letter-spacing: -.05em;
  }

  .dv-ind-outcome { font-size: .92rem; font-weight: 650; }

  .dv-ind-toggle {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 1px solid #181a1755;
    border-radius: 50%;
  }

  .dv-ind-panel {
    display: grid;
    grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr);
    align-items: start;
    gap: clamp(24px, 7vw, 100px);
    padding: clamp(24px, 4vw, 50px);
    background: var(--ind-ink);
    color: #f8f7f3;
    animation: dv-ind-panel-in .25s ease-out;
  }

  .dv-ind-panel[hidden] { display: none; }

  @keyframes dv-ind-panel-in {
    from { opacity: .72; }
    to { opacity: 1; }
  }

  .dv-ind-page .dv-ind-panel h4 {
    max-width: 22ch;
    font-size: clamp(1.9rem, 1.2rem + 2.2vw, 3.5rem);
    line-height: 1.02;
    letter-spacing: -.055em;
  }

  .dv-ind-page .dv-ind-panel-copy p {
    max-width: 50ch;
    margin-top: 14px;
    color: #d9ddd4;
    line-height: 1.65;
  }

  .dv-ind-page .dv-ind-panel .dv-ind-cta {
    background: var(--ind-coral);
    color: var(--ind-ink);
  }

  .dv-ind-page .dv-ind-panel .dv-ind-cta:hover { background: #ffb39e; }
  .dv-ind-facts { display: grid; gap: 18px; }
  .dv-ind-facts > div { border-top: 1px solid #646a60; padding-top: 12px; }
  .dv-ind-facts dt { margin-bottom: 8px; color: var(--ind-coral); font-weight: 750; }
  .dv-ind-facts dd { color: #ebeee7; line-height: 1.6; }
  .dv-ind-facts ul { list-style: none; padding: 0; }

  .dv-ind-page .dv-ind-other { margin-top: 24px; color: #51594f; }

  .dv-ind-other a {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--ind-ink);
    font-weight: 750;
    text-underline-offset: 4px;
  }

  .dv-ind-page :is(.dv-ind-cta, .dv-ind-trigger, .dv-ind-other a):focus-visible {
    outline: 3px solid #9e351f;
    outline-offset: 3px;
  }

  .dv-ind-page .dv-ind-panel .dv-ind-cta:focus-visible { outline-color: #fff; }

  @media (max-width: 740px) {
    .dv-ind-page .dv-ind-shell { width: calc(100% - 32px); }
    .dv-ind-hero-inner, .dv-ind-panel { grid-template-columns: 1fr; }
    .dv-ind-directory-head { align-items: start; flex-direction: column; }
    .dv-ind-page .dv-ind-trigger {
      grid-template-columns: minmax(0, 1fr) 38px;
      gap: 5px 12px;
      min-height: 74px;
    }

    .dv-ind-outcome { grid-column: 1; }
    .dv-ind-toggle { grid-column: 2; grid-row: 1 / span 2; width: 38px; height: 38px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .dv-ind-page [data-aos] {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }

    .dv-ind-page .dv-ind-panel { animation: none; }
    .dv-ind-page :is(.dv-ind-trigger, .dv-ind-cta) { transition: none; }
    .dv-ind-page .dv-ind-cta:hover { transform: none; }
  }
`

