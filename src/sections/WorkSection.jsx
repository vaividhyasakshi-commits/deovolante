import { plans } from '../data/content'
export default function WorkSection({ choose, Heading = 'h2' }) {
  return (
    <section className="section wrap work" id="work">
      <div className="eyebrow">Work with us</div>
      <Heading className="section-heading">
        Ways to <em>get started.</em>
      </Heading>
      <div className="plans">
        {plans.map(([name, title, description]) => (
          <article key={name}>
            <h3>{name}</h3>
            <h4>{title}</h4>
            <p>{description}</p>
            <a className="button dark" href="#contact" onClick={() => choose(name)}>
              Ask about {name}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
