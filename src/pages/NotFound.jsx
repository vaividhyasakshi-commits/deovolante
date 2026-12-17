import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="dv-route">
      <section className="dvr-not-found" aria-labelledby="dvr-404-title">
        <div className="dvr-shell dvr-not-found-inner">
          <div className="dvr-404-number" aria-hidden="true">404</div>

          <div className="dvr-not-found-copy" data-aos="fade-up">
            <p className="dvr-kicker">Error 404</p>
            <h1 id="dvr-404-title">Page not found.</h1>
            <p>This link may have changed. Head back to the homepage or explore our services.</p>
            <div className="dvr-actions">
              <Link to="/" className="dvr-button dvr-button-primary">
                <ArrowLeft size={18} aria-hidden="true" /> Back to home
              </Link>
              <Link to="/services/" className="dvr-button dvr-button-outline">
                Explore services <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
