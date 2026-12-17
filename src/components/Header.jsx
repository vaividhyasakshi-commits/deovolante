import ServiceMenuLinks from '../ServiceMenuLinks'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import { services, serviceSlug } from '../data/content'
import Brand from './Brand'
export default function Header() {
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
          <Link to="/">Home</Link>
   <Link to="/about/">About us</Link>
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
          <Link to="/industries/">Industries</Link>
          <Link to="/our-approach/">Our approach</Link>
          <Link to="/work-with-us/">Work with us</Link>
        </nav>
        <Link to="/contact/" className="button nav-cta">
          Let’s talk <MessageCircle size={18} />
        </Link>
      </div>
    </header>
  )
}

