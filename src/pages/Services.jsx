import {
  ArrowDown, ArrowLeft, ArrowUpRight, Clapperboard, Code2,
  Crosshair, Megaphone, Search, Tv, Users,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { serviceCatalog } from '../serviceCatalog'
import { serviceUkDetails } from '../serviceUkDetails'
import NotFound from './NotFound'

const icons = {
  target: Crosshair,
  social: Megaphone,
  search: Search,
  video: Clapperboard,
  people: Users,
  web: Code2,
  tv: Tv,
}

const heroPhoto = ''

function ServiceDirectory() {
  return (
    <>
      <section className={`dvs-hero dvs-directory-hero dv-photo-hero${heroPhoto ? "" : " dvs-directory-graphic"}`} aria-labelledby="dvs-title">
        {heroPhoto && <img className="dv-photo-hero-image" src={heroPhoto} alt="" fetchPriority="high" />}
        <div className="dvs-shell dvs-hero-inner">
          <div data-aos="fade-up">
            <p className="dvs-label">Digital marketing for UK businesses</p>
            <h1 id="dvs-title">Be seen where<br /><em>it matters.</em></h1>
          </div>
          <div className="dvs-hero-side">
            <p>Search, paid media and creative for businesses selling locally, across UK regions or nationwide.</p>
            <a className="dvs-button" href="#service-directory">
              See all services <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="service-directory" className="dvs-shell dvs-section" aria-labelledby="dvs-directory-title">
        <h2 id="dvs-directory-title">Find the service you need.</h2>
        <div className="dvs-directory">
          {serviceCatalog.map(({ slug, name, icon, headline }) => {
            const Icon = icons[icon]
            return (
              <Link className="dvs-directory-row" key={slug} to={`/services/${slug}/`}>
                <span className="dvs-icon"><Icon size={23} aria-hidden="true" /></span>
                <h3>{name}</h3>
                <p>{headline}</p>
                <ArrowUpRight size={21} aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>
    </>
  )
}

function ServiceDetail({ service }) {
  const uk = serviceUkDetails[service.slug]
  const Icon = icons[service.icon]

  return (
    <>
      <section className="dvs-hero dvs-detail-hero" aria-labelledby="dvs-detail-title">
        <div className="dvs-shell">
          <Link to="/services/" className="dvs-back">
            <ArrowLeft size={17} aria-hidden="true" /> All services
          </Link>
          <div className="dvs-detail-hero-inner">
            <div>
              <h1 id="dvs-detail-title">{service.name}</h1>
              <p className="dvs-detail-tagline">{service.headline}</p>
              <p className="dvs-detail-intro">{service.intro}</p>
              <Link className="dvs-button" to="/contact/">
                Discuss your campaign <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="dvs-detail-art" aria-hidden="true"><Icon size={132} strokeWidth={1.1} /></div>
          </div>
        </div>
      </section>

      <nav className="dvs-content-nav" aria-label="On this service page">
        <div className="dvs-shell">
          <a href="#service-deliverables">Deliverables</a>
          <a href="#service-process">Process</a>
          <a href="#service-uk-example">UK example</a>
          <a href="#service-faq">FAQs</a>
        </div>
      </nav>

      <section className="dvs-shell dvs-section dvs-includes" id="service-deliverables" aria-labelledby="dvs-includes-title">
        <div>
          <h2 id="dvs-includes-title">What’s included.</h2>
          <p className="dvs-fit"><strong>Who it’s for</strong>{service.fit}</p>
        </div>
        <div className="dvs-includes-list">
          {service.includes.map(([title, text]) => (
            <article key={title}>
              <span className="dvs-deliverable-icon" aria-hidden="true"><Icon size={23} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dvs-process-band" id="service-process" aria-labelledby="dvs-process-title">
        <div className="dvs-shell dvs-section dvs-process">
          <div>
            <h2 id="dvs-process-title">How it works.</h2>
            <ol className="dvs-steps">
              {service.process.map((step, index) => (
                <li key={step}>
                  <span className="dvs-step-number" aria-hidden="true">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="dvs-measure">
            <h3>What we measure</h3>
            <p>{service.metrics}</p>
          </div>
        </div>
      </section>

            <section className="dvs-shell dvs-section dvs-uk-section" id="service-uk-example" aria-labelledby="dvs-uk-title">
        <div className="dvs-uk-intro">
          <p className="dvs-label">UK campaign example</p>
          <h2 id="dvs-uk-title">{uk.exampleTitle}</h2>
          <p>{uk.example}</p>
        </div>

        <div className="dvs-uk-scope">
          <div>
            <h3>What we need to get started</h3>
            <ul>
              {uk.inputs.map(input => <li key={input}>{input}</li>)}
            </ul>
          </div>
          <div>
            <h3>What affects the quote</h3>
            <p>{uk.quote}</p>
          </div>
        </div>
      </section>

      <section className="dvs-shell dvs-section dvs-service-end" id="service-faq" aria-labelledby="dvs-faq-title">
        <div>
          <h2 id="dvs-faq-title">Questions before you start.</h2>
          <div className="dvs-faq-list">
            {[service.faq, ...uk.faqs].map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="dvs-enquiry-panel" aria-labelledby="dvs-enquiry-title">
          <h3 id="dvs-enquiry-title">Planning a UK campaign?</h3>
          <p>Share your target locations, priorities and what you’d like the campaign to achieve.</p>
          <Link className="dvs-button" to="/contact/">
            Discuss your campaign <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link to="/services/" className="dvs-back">
            <ArrowLeft size={17} aria-hidden="true" /> Explore all services
          </Link>
        </aside>
      </section>
    </>
  )
}

export default function Services() {
  const { serviceSlug } = useParams()
  const service = serviceCatalog.find(item => item.slug === serviceSlug)

  if (serviceSlug && !service) return <NotFound />

  return (
    <div className="dv-services-pages">
      {service ? <ServiceDetail key={service.slug} service={service} /> : <ServiceDirectory />}
    </div>
  )
}


