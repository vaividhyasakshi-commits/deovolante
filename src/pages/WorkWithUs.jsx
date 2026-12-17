import { useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import Contact from '../sections/ContactSection'

const plans = [
  {
    name: 'Launch',
    audience: 'For a focused campaign',
    scope: 'One or two channels',
    reporting: 'Conversion tracking and a monthly performance report',
    description: 'Start with a clear goal and focus your budget on the channels most relevant to it.',
  },
  {
    name: 'Scale',
    audience: 'For multi-channel growth',
    scope: 'Paid and organic search, social and video',
    reporting: 'Performance reviews every fortnight',
    description: 'Bring search, social and creative together so you can see where to put the next pound.',
  },
  {
    name: 'Enterprise',
    audience: 'For national campaigns',
    scope: 'Campaigns across locations with a dedicated account lead',
    reporting: 'Live dashboards and quarterly reviews',
    description: 'Coordinate campaigns across locations with one account lead and shared reporting.',
  },
]

export default function WorkWithUs() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [plan, setPlan] = useState('')
  const [industry, setIndustry] = useState('')
  const active = plans[activeIndex]

  return (
    <div className="dv-work-page">
      <style>{workStyles}</style>

      <section className="dv-photo-hero dv-work-hero" aria-labelledby="dv-work-title">
        <img className="dv-photo-hero-image" src="/img/shard.jpg" alt="" fetchPriority="high" />

        <div className="dvw-shell dvw-hero-inner">
          <div data-aos="fade-up">
            <p className="dvw-label">Work with us</p>
            <h1 id="dv-work-title">Find your<br /><em>campaign plan.</em></h1>
          </div>

          <div className="dvw-hero-side" data-aos="fade-up">
            <p>
              From a focused first campaign to media across multiple locations,
              find the level of support that fits your goals.
            </p>
            <a className="dvw-button" href="#compare-plans">
              Compare plans <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="dvw-shell dvw-compare" id="compare-plans" aria-labelledby="dvw-compare-title">
        <div className="dvw-section-head" data-aos="fade-up">
          <h2 id="dvw-compare-title">What’s included?</h2>
          <p>Select a plan to see the next step.</p>
        </div>

        <div className="dvw-table-scroll" role="region" aria-label="Campaign plan comparison" tabIndex={0}>
          <table className="dvw-table" aria-labelledby="dvw-compare-title">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                {plans.map(({ name, audience }, index) => (
                  <th
                    key={name}
                    scope="col"
                    className={activeIndex === index ? 'is-selected' : undefined}
                  >
                    <button
                      type="button"
                      aria-pressed={activeIndex === index}
                      aria-controls="dvw-selection"
                      onClick={() => setActiveIndex(index)}
                    >
                      <strong>{name}</strong>
                      <small>{audience}</small>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Campaign scope</th>
                {plans.map(({ name, scope }, index) => (
                  <td key={name} className={activeIndex === index ? 'is-selected' : undefined}>{scope}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">Reporting</th>
                {plans.map(({ name, reporting }, index) => (
                  <td key={name} className={activeIndex === index ? 'is-selected' : undefined}>{reporting}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="dvw-selection" id="dvw-selection">
          <div aria-live="polite" aria-atomic="true">
            <h3>{active.name}</h3>
            <p>{active.description}</p>
          </div>
          <a
            className="dvw-button"
            href="#contact"
            onClick={() => setPlan(active.name)}
          >
            Discuss {active.name} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>

      <Contact industry={industry} setIndustry={setIndustry} plan={plan} setPlan={setPlan} />
    </div>
  )
}

const workStyles = `
  .dv-work-page {
    --dvw-dark: #191e1b;
    --dvw-paper: #f8f7f3;
    --dvw-coral: #ff9b80;
    --dvw-line: #d4d6ce;
    background: var(--dvw-paper);
    color: var(--dvw-dark);
  }

  .dv-work-page .dvw-shell {
    width: min(1240px, calc(100% - 64px));
    margin-inline: auto;
  }

  .dv-work-page .dv-work-hero {
    display: grid;
    align-items: end;
    min-height: clamp(570px, 82svh, 930px);
    padding-block: 90px clamp(48px, 7vw, 100px);
  }

  .dv-work-page .dvw-hero-inner {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(210px, 29ch);
    align-items: end;
    gap: clamp(22px, 4vw, 55px);
  }

  .dv-work-page :is(.dvw-hero-inner, .dvw-compare) :is(h1, h2, h3, p) { margin: 0; }

  .dv-work-page .dvw-label {
    margin-bottom: 19px;
    color: var(--dvw-coral);
    font-size: .76rem;
    font-weight: 800;
    letter-spacing: .13em;
    text-transform: uppercase;
  }

  .dv-work-page .dv-work-hero h1 {
    color: #fff;
    font-size: clamp(3.45rem, 1.9rem + 5.6vw, 8.2rem);
    font-weight: 800;
    line-height: .9;
    letter-spacing: -.08em;
  }

  .dv-work-page .dv-work-hero em { color: var(--dvw-coral); font-style: normal; }
  .dv-work-page .dvw-hero-side p { color: #f4f4ee; line-height: 1.6; }

  .dv-work-page .dvw-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: fit-content;
    min-height: 48px;
    padding: 10px 18px;
    border-radius: 999px;
    background: var(--dvw-coral);
    color: #211915;
    font-size: .92rem;
    font-weight: 750;
    text-decoration: none;
  }

  .dv-work-page .dvw-button:hover { background: #ffb39e; }
  .dv-work-page .dvw-hero-side .dvw-button { margin-top: 21px; }
  .dv-work-page :is(#compare-plans, #contact) { scroll-margin-top: 100px; }
  .dv-work-page .dvw-compare { padding-block: clamp(55px, 8vw, 105px); }

  .dv-work-page .dvw-section-head {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 16px;
    margin-bottom: 27px;
  }

  .dv-work-page .dvw-section-head h2 {
    font-size: clamp(2.4rem, 1.35rem + 3.6vw, 5.1rem);
    line-height: .98;
    letter-spacing: -.07em;
  }

  .dv-work-page .dvw-section-head p { color: #525a51; }

  .dv-work-page .dvw-table-scroll {
    overflow-x: auto;
    border-block: 1px solid var(--dvw-line);
  }

  .dv-work-page .dvw-table {
    width: 100%;
    min-width: 640px;
    border-collapse: collapse;
    table-layout: fixed;
    color: var(--dvw-dark);
  }

  .dv-work-page .dvw-table :is(th, td) {
    padding: 17px;
    border-bottom: 1px solid var(--dvw-line);
    border-right: 1px solid var(--dvw-line);
    background: transparent;
    text-align: left;
    vertical-align: top;
    line-height: 1.45;
  }

  .dv-work-page .dvw-table tr > :last-child { border-right: 0; }
  .dv-work-page .dvw-table tbody tr:last-child > * { border-bottom: 0; }
  .dv-work-page .dvw-table tr > :first-child { width: 20%; }
  .dv-work-page .dvw-table thead th:not(:first-child) { padding: 0; }

  .dv-work-page .dvw-table button {
    display: grid;
    align-content: start;
    gap: 5px;
    width: 100%;
    min-height: 99px;
    padding: 17px;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    text-align: left;
  }

  .dv-work-page .dvw-table button:hover { background: #edece4; }
  .dv-work-page .dvw-table button[aria-pressed="true"] { background: var(--dvw-coral); }
  .dv-work-page .dvw-table button strong { font-size: clamp(1.2rem, 2.2vw, 1.75rem); letter-spacing: -.04em; }
  .dv-work-page .dvw-table button small { font-size: .86rem; font-weight: 600; }
  .dv-work-page .dvw-table td.is-selected { background: #ffe2d9; }

  .dv-work-page .dvw-selection {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
    padding: clamp(20px, 4vw, 40px);
    background: var(--dvw-dark);
    color: #fff;
  }

  .dv-work-page .dvw-selection h3 {
    font-size: clamp(1.5rem, 2.5vw, 2.4rem);
    letter-spacing: -.04em;
  }

  .dv-work-page .dvw-selection p { max-width: 56ch; margin-top: 6px; color: #d5dcd4; line-height: 1.55; }
  .dv-work-page .dvw-selection .dvw-button { flex: none; }

  .dv-work-page :is(.dvw-table-scroll, .dvw-table button, .dvw-button):focus-visible {
    outline: 3px solid #aa4328;
    outline-offset: -4px;
  }

  @media (max-width: 740px) {
    .dv-work-page .dvw-shell { width: calc(100% - 32px); }
    .dv-work-page .dvw-hero-inner { grid-template-columns: 1fr; }
    .dv-work-page :is(.dvw-section-head, .dvw-selection) { align-items: start; flex-direction: column; }
  }

  @media (prefers-reduced-motion: reduce) {
    .dv-work-page [data-aos] { opacity: 1 !important; transform: none !important; transition: none !important; }
  }
`
