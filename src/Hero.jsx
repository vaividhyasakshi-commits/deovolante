import ServiceMenuLinks from './ServiceMenuLinks'
import { useEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronDown, MapPin, Menu, MessageCircle, X } from 'lucide-react'
import { siGoogleads, siMeta, siTiktok, siYoutube } from 'simple-icons'
import { services } from './content'

export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="Deovolante Media home">
      <svg viewBox="5 2 58 58" aria-hidden="true" fill="none" strokeWidth="8" strokeLinecap="round">
        <circle cx="25" cy="40" r="13" stroke="currentColor" />
        <path d="M38 53V32" stroke="currentColor" />
        <path d="M38 32C38 19 45 11 57 8" stroke="var(--coral)" />
      </svg>
      <span>deovolante</span>
      <span className="media">media</span>
    </a>
  )
}

function Header({ onService }) {
  const [mobile, setMobile] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const serviceToggle = useRef(null)
  function close() {
    setMobile(false)
    setDropdown(false)
  }

  useEffect(() => {
    if (!mobile && !dropdown) return
    function outside(e) {
      if (!header.current.contains(e.target)) close()
    }
    function escape(e) {
      if (e.key !== 'Escape') return
      if (dropdown) {
        setDropdown(false)
        serviceToggle.current.focus()
      } else {
        close()
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [mobile, dropdown])

  return (
    <header
      ref={header}
      onClick={(e) => {
        if (e.target.closest('a')) close()
      }}
    >
      <div className="wrap nav-inner">
        <Brand />
        <button
          type="button"
          ref={toggle}
          className="mobile-toggle"
          aria-label={mobile ? 'Close menu' : 'Open menu'}
          aria-controls="navigation"
          aria-expanded={mobile}
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="navigation" className={mobile ? 'open' : ''}>
          <a href="#about">About us</a>
          <div className="service-menu">
            <button
              ref={serviceToggle}
              onClick={() => setDropdown(!dropdown)}
              aria-expanded={dropdown}
              aria-controls="service-links"
            >
              Services <ChevronDown size={16} />
            </button>
            <div id="service-links" hidden={!dropdown}>
            <ServiceMenuLinks />
          </div>
          </div>
          <a href="#industries">Industries</a>
          <a href="#approach">Our approach</a>
          <a href="#work" className="mobile-link">
            Work with us
          </a>
        </nav>
        <a href="#contact" className="button nav-cta">
          Let’s talk <MessageCircle size={18} />
        </a>
      </div>
    </header>
  )
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short',
})
function LondonTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()))
    update()
    const id = setInterval(update, 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="city">
      <MapPin size={16} /> London, UK{' '}
      {time && (
        <>
          <i />
          {time}
        </>
      )}
    </div>
  )
}

function Platform({ icon, children, className }) {
  return (
    <span className={className}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icon.path} />
      </svg>
      {children}
    </span>
  )
}

function Platforms() {
  return (
    <div className="platforms" role="group" aria-label="Advertising platforms">
      <div className="wrap platform-list">
        <Platform icon={siGoogleads} className="google">
          Google Ads
        </Platform>
        <Platform icon={siMeta} className="meta">
          Meta
        </Platform>
        <span className="linkedin">
          Linked<b>in</b>
        </span>
        <Platform icon={siTiktok} className="tiktok">
          TikTok
        </Platform>
        <Platform icon={siYoutube} className="youtube">
          <b>YouTube</b>
        </Platform>
        <span className="microsoft">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z" />
          </svg>
          Microsoft
        </span>
      </div>
    </div>
  )
}

export default function Hero({ onService }) {
  return (
    <>
      <div className="hero" id="top">
        <img
          className="hero-image"
          src="/images/piccadilly.webp"
          alt="A fashion campaign on a curved billboard above a London double-decker bus"
          fetchPriority="high"
        />
        <Header onService={onService} />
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
      <Platforms />
    </>
  )
}

