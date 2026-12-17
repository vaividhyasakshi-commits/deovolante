import { CalendarDays } from 'lucide-react'
import LondonTime from '../components/LondonTime'
export default function Hero() {
  return (
    <div className="hero">
      <img
        className="hero-image"
        src="/img/piccadilly.webp"
        alt="A fashion campaign on a curved billboard above a London double-decker bus"
        fetchPriority="high"
      />

      <div className="wrap hero-body">
        <div className="hero-copy">
          <div className="eyebrow">UK digital marketing agency</div>
          <h1>
            Get found.
            <br />
            Get chosen.
            <br />
            <em>Grow.</em>
          </h1>
          <p>
            We help UK businesses turn searches, clicks and views into qualified leads and sales.
          </p>
          <div className="actions">
            <a href="#contact" className="button primary">
              <CalendarDays size={19} />
              Book a strategy call
            </a>
            <a href="#services" className="button secondary">
              Explore services
            </a>
          </div>
        </div>
        <LondonTime />
      </div>
    </div>
  )
}
