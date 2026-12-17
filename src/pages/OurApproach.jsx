import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'

const stages = [
  {
    name: 'Discover',
    period: 'Weeks 1–2',
    title: 'Find out where customers come from.',
    description: 'We review your website, campaigns and tracking alongside competitors and customer searches. That gives us a starting point for deciding where the budget can do more.',
    deliverable: 'A review of existing activity, tracking and opportunities.',
  },
  {
    name: 'Plan',
    period: 'Weeks 3–4',
    title: 'Give every channel a clear job.',
    description: 'We agree what a good result looks like, choose the channels and allocate the budget. Creative, landing pages and tracking are planned around the same goals.',
    deliverable: 'A media plan, creative brief and launch calendar.',
  },
  {
    name: 'Launch',
    period: 'Month 2',
    title: 'Get live and check what people do.',
    description: 'We launch the campaign, check that calls, bookings or purchases are being recorded, then compare early results across ads and landing pages.',
    deliverable: 'Live campaigns, tracking checks and an early performance review.',
  },
  {
    name: 'Optimise',
    period: 'Month 3 onwards',
    title: 'Decide where the next pound goes.',
    description: 'We compare the cost and quality of results, adjust spend and agree what to test next. You can see what changed and how it affected performance.',
    deliverable: 'A performance review and a clear plan for the next tests.',
  },
]

export default function OurApproach() {
  const [activeIndex, setActiveIndex] = useState(0)
  const active = stages[activeIndex]

  return (
    <div className="dv-approach">
      <section className="dv-photo-hero dv-approach-hero" aria-labelledby="dv-approach-title">
        <img className="dv-photo-hero-image" src="/img/thames.jpg" alt="" fetchPriority="high" />
        <div className="dv-approach-shell dv-approach-hero-inner">
          <div data-aos="fade-up">
            <p className="dv-approach-label">Our approach</p>
            <h1 id="dv-approach-title">Where should<br />your next <em>pound go?</em></h1>
          </div>

          <div className="dv-approach-hero-side" data-aos="fade-up">
            <p>See how we plan, launch and improve campaigns, and what you’ll get at each stage.</p>
            <a href="#campaign-process" className="dv-approach-button">
              See how we work <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="dv-approach-shell dv-approach-process"
        id="campaign-process"
        aria-labelledby="dv-process-heading"
      >
        <h2 id="dv-process-heading" data-aos="fade-up">From first call to live campaign.</h2>

        <div className="dv-approach-timeline">
          <div className="dv-approach-stages" role="group" aria-label="Campaign stages">
            {stages.map(({ name, period }, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={activeIndex === index}
                aria-controls="dv-approach-stage"
                onClick={() => setActiveIndex(index)}
              >
                <span>
                  <strong>{name}</strong>
                  <small>{period}</small>
                </span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div className="dv-approach-stage" id="dv-approach-stage" aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
            <p>{active.description}</p>
            <dl>
              <dt>What you get</dt>
              <dd>{active.deliverable}</dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="dv-approach-next">
        <div className="dv-approach-shell">
          <h2>Find the right level of support.</h2>
          <Link to="/work-with-us/" className="dv-approach-button">
            Compare plans <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
