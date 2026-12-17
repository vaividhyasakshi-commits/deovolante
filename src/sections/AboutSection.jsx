import { Check } from 'lucide-react'
export default function AboutSection({ Heading = 'h2' }) {
  return (
    <section className="section wrap split about" id="about">
      <div className="photo">
        <img
          loading="lazy"
          src="/img/mews.jpg"
          alt="A quiet London mews"
        />
      </div>
      <div>
        <div className="eyebrow">About Deovolante Media</div>
        <Heading className="section-heading">
          One team for your <em>digital growth.</em>
        </Heading>
        <p>
          Our UK-led team brings strategists, media buyers, designers and video editors together.
          From your first local campaign to a national rollout, you have one point of contact.
        </p>
        <ul className="checks">
          {[
            'Your accounts and data stay in your name',
            'Clear project or retainer fees in pounds',
            'Reports focused on leads and revenue',
          ].map((item) => (
            <li key={item}>
              <Check size={18} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
