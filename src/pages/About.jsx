import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Clapperboard, Megaphone, Search } from 'lucide-react'

const disciplines = [
  {
    label: 'Search',
    icon: Search,
    title: 'Be there when people look.',
    description: 'We use Google Ads, SEO and local search to reach people already looking for what you offer. Your keyword strategy, landing pages and conversion tracking are planned together.',
  },
  {
    label: 'Media',
    icon: Megaphone,
    title: 'Give every campaign a clear job.',
    description: 'We plan paid media around the people you need to reach and the action you want them to take. Campaign performance guides where we put the next pound.',
  },
  {
    label: 'Creative',
    icon: Clapperboard,
    title: 'Make the message worth a second look.',
    description: 'We develop video, ad creative and landing pages around one clear message, then adapt the work to the channel and the people seeing it.',
  },
]

export default function AboutPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef([])
  const { icon: ActiveIcon, title, description } = disciplines[activeIndex]

  function handleTabKeys(event, index) {
    const last = disciplines.length - 1
    const destinations = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }
    const next = destinations[event.key]

    if (next === undefined) return

    event.preventDefault()
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="dv-about-page">
      <style>{aboutStyles}</style>

      <section className="dva-hero" aria-labelledby="dva-title">
        <img
          className="dva-hero-image"
          src="/img/bridge.jpg"
          alt="Tower Bridge over the River Thames in London"
          fetchPriority="high"
        />

        <div className="dva-shell dva-hero-inner">
          <div className="dva-hero-copy" data-aos="fade-up">
            <p className="dva-kicker">About Deovolante</p>
            <h1 id="dva-title">One team.<br /><em>Built for UK brands.</em></h1>
            <p className="dva-hero-description">
              Search, paid media and creative working together to turn interest into bookings and sales.
            </p>
          </div>

          <a className="dva-scroll" href="#about-team">
            Get to know us <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="dva-shell dva-section dva-story" id="about-team" aria-labelledby="dva-story-title">
        <div data-aos="fade-up">
          <p className="dva-kicker">Who we are</p>
          <h2 id="dva-story-title">Your customers see one brand.</h2>
        </div>

        <div className="dva-story-copy" data-aos="fade-up">
          <p className="dva-lead">We plan the whole journey around that.</p>
          <p>
            A customer might see your video on Instagram, search for you on Google
            and book through your website. We bring the teams behind those steps
            together so the message carries through.
          </p>
          <p>
            From local enquiries to campaigns across multiple locations, we agree
            what a good result looks like and track the actions that matter to your business.
          </p>
        </div>
      </section>

      <section className="dva-disciplines" aria-labelledby="dva-disciplines-title">
        <div className="dva-shell dva-section">
          <div className="dva-section-heading" data-aos="fade-up">
            <div>
              <p className="dva-kicker">What we do</p>
              <h2 id="dva-disciplines-title">From discovery<br />to <em>decision.</em></h2>
            </div>
            <Link to="/services/" className="dva-link">
              Explore services <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="dva-explorer">
            <div className="dva-tablist" role="tablist" aria-label="Our disciplines">
              {disciplines.map(({ label, icon: Icon }, index) => (
                <button
                  key={label}
                  ref={node => { tabRefs.current[index] = node }}
                  type="button"
                  role="tab"
                  id={`dva-tab-${index}`}
                  aria-controls={`dva-panel-${index}`}
                  aria-selected={activeIndex === index}
                  tabIndex={activeIndex === index ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={event => handleTabKeys(event, index)}
                >
                  <Icon size={19} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            {disciplines.map(({ label }, index) => (
              <div
                key={label}
                className="dva-panel"
                role="tabpanel"
                id={`dva-panel-${index}`}
                aria-labelledby={`dva-tab-${index}`}
                tabIndex={0}
                hidden={activeIndex !== index}
              >
                {activeIndex === index && (
                  <>
                    <div className="dva-panel-copy">
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                    <div className="dva-panel-visual" aria-hidden="true">
                      <ActiveIcon size={102} strokeWidth={1.15} />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dva-shell dva-section dva-next">
        <div data-aos="fade-up">
          <p className="dva-kicker">Our approach</p>
          <h2>From the first brief<br />to the next campaign.</h2>
        </div>

        <Link className="dva-cta" to="/our-approach/">
          How we work <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}

const aboutStyles = `
  .dv-about-page {
    --dva-ink: #191e1c;
    --dva-dark: #151716;
    --dva-paper: #f8f7f3;
    --dva-orange: #ff9b80;
    --dva-muted: #515953;
    background: var(--dva-paper);
    color: var(--dva-ink);
    font-family: "Inter", system-ui, sans-serif;
  }

  .dv-about-page * { box-sizing: border-box; }
  .dv-about-page :is(h1, h2, h3, p) { margin: 0; }
  .dv-about-page a { color: inherit; text-decoration: none; }
  .dv-about-page :focus-visible { outline: 3px solid #c64f30; outline-offset: 5px; }
  .dv-about-page em { font-style: normal; color: var(--dva-orange); }

  .dva-shell { width: min(1240px, calc(100% - 64px)); margin-inline: auto; }
  .dva-section { padding-block: clamp(60px, 9vw, 120px); }

  .dv-about-page .dva-kicker {
    margin-bottom: 18px;
    font-size: .75rem;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: .14em;
  }

  .dv-about-page h2 {
    font-size: clamp(2.6rem, 1.45rem + 3.55vw, 5.7rem);
    line-height: .98;
    letter-spacing: -.07em;
  }

  .dva-hero {
    position: relative;
    isolation: isolate;
    display: grid;
    align-items: end;
    min-height: clamp(570px, 83svh, 940px);
    overflow: hidden;
    background: var(--dva-dark);
    color: #fff;
  }

  .dva-hero-image,
  .dva-hero::after {
    position: absolute;
    z-index: -1;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .dva-hero-image { display: block; object-fit: cover; object-position: center 48%; }

  .dva-hero::after {
    content: "";
    background:
      linear-gradient(90deg, #0c1110de, #0c111054 60%, #0c11100d),
      linear-gradient(0deg, #0c1110eb, transparent 68%);
  }

  .dva-hero-inner { padding-block: 100px 48px; }
  .dva-hero .dva-kicker { color: var(--dva-orange); }

  .dva-hero h1 {
    font-size: clamp(3.2rem, 1.65rem + 5.8vw, 8.5rem);
    line-height: .91;
    letter-spacing: -.085em;
  }

  .dv-about-page .dva-hero-description {
    max-width: 42ch;
    margin-top: 22px;
    color: #f1f1eb;
    font-size: clamp(1rem, 1.7vw, 1.24rem);
    line-height: 1.6;
  }

  .dva-scroll, .dva-link {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    font-weight: 700;
  }

  .dva-scroll {
    min-height: 44px;
    margin-top: 26px;
    padding-bottom: 3px;
    border-bottom: 1px solid var(--dva-orange);
  }

  .dva-scroll svg, .dva-link svg, .dva-cta svg { transition: transform .2s ease; }
  .dva-scroll:hover svg { transform: translateY(3px); }
  .dva-link:hover svg, .dva-cta:hover svg { transform: translate(3px, -3px); }

  .dva-story {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
    align-items: end;
    gap: clamp(24px, 7vw, 105px);
    scroll-margin-top: 90px;
  }

  .dva-story-copy {
    display: grid;
    gap: 14px;
    max-width: 54ch;
    color: var(--dva-muted);
    line-height: 1.65;
  }

  .dva-story-copy .dva-lead {
    color: var(--dva-ink);
    font-size: clamp(1.3rem, 2.3vw, 1.9rem);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -.035em;
  }

  .dva-disciplines { background: var(--dva-dark); color: #f7f5ee; }
  .dva-disciplines :focus-visible, .dva-hero :focus-visible { outline-color: var(--dva-orange); }

  .dva-section-heading {
    display: flex;
    justify-content: space-between;
    align-items: end;
    gap: 20px;
    margin-bottom: 34px;
  }

  .dv-about-page .dva-link { color: var(--dva-orange); }

  .dva-tablist {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border: 1px solid #454943;
  }

  .dva-tablist button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 60px;
    padding: 10px 8px;
    border: 0;
    border-inline-end: 1px solid #454943;
    background: transparent;
    color: inherit;
    font: inherit;
    font-weight: 700;
    transition: background-color .2s, color .2s;
  }

  .dva-tablist button:last-child { border-inline-end: 0; }
  .dva-tablist button:hover { background: #282d28; }
  .dva-tablist button[aria-selected="true"] { background: var(--dva-orange); color: #201915; }
  .dva-tablist button:focus-visible { outline-offset: -5px; outline-color: #fff; }
  .dva-tablist button[aria-selected="true"]:focus-visible { outline-color: #201915; }

  .dva-panel {
    display: grid;
    grid-template-columns: 1.3fr .7fr;
    align-items: center;
    gap: 20px;
    min-height: 295px;
    padding: clamp(24px, 5vw, 64px);
    border: 1px solid #454943;
    border-top: 0;
    background: #202320;
  }

  .dva-panel[hidden] { display: none; }

  .dva-panel-copy h3 {
    max-width: 20ch;
    font-size: clamp(1.9rem, 1rem + 2.7vw, 4rem);
    line-height: 1.02;
    letter-spacing: -.055em;
  }

  .dva-panel-copy p { max-width: 49ch; margin-top: 14px; color: #d2d6ce; line-height: 1.65; }

  .dva-panel-visual {
    display: grid;
    place-items: center;
    min-height: 164px;
    color: var(--dva-orange);
    background-image: radial-gradient(#ff9b8054 1px, transparent 1px);
    background-size: 13px 13px;
  }

  .dva-panel-visual svg { width: clamp(64px, 10vw, 102px); height: auto; }

  .dva-next { display: flex; justify-content: space-between; align-items: end; gap: 26px; }

  .dv-about-page .dva-cta {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 12px;
    min-height: 54px;
    padding: 12px 22px;
    border-radius: 999px;
    background: var(--dva-orange);
    color: #201915;
    font-weight: 750;
  }

  @media (max-width: 700px) {
    .dva-shell { width: calc(100% - 32px); }
    .dva-hero { min-height: max(570px, 76svh); }
    .dva-hero-image { object-position: 58% center; }
    .dva-story { grid-template-columns: 1fr; }
    .dva-section-heading, .dva-next { flex-direction: column; align-items: start; }
    .dva-panel { grid-template-columns: 1fr; min-height: 0; }
    .dva-panel-visual { grid-row: 1; min-height: 92px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .dv-about-page [data-aos] { opacity: 1 !important; transform: none !important; transition: none !important; }
    .dv-about-page :is(a svg, button) { transition: none; }
  }
`
