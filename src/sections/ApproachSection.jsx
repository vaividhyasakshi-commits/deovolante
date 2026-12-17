import { useState } from 'react'
import { stages } from '../data/content'
export default function ApproachSection({ Heading = 'h2' }) {
  const [active, setActive] = useState(0)
  return (
    <section className="section approach" id="approach">
      <div className="wrap">
        <div className="eyebrow">Our approach</div>
        <Heading className="section-heading">
          Your first <em>90 days.</em>
        </Heading>
        <div className="stages">
          {stages.map(([title, time], i) => (
            <button
              key={title}
              aria-pressed={active === i}
              aria-controls="stage-content"
              onClick={() => setActive(i)}
            >
              <span>{time}</span>
              {title}
            </button>
          ))}
        </div>
        <div className="stage-content split" id="stage-content">
          <div aria-live="polite">
            <h3>{stages[active][2]}</h3>
            <p>{stages[active][3]}</p>
          </div>
          <div className="photo">
            <img
              loading="lazy"
              src="/img/skyline.jpg"
              alt="Aerial view of Tower Bridge and the London skyline"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
