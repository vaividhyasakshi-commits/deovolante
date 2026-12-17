
import { sectors } from '../data/content'

export default function IndustriesSection({choose}){

  return (
    <section className="section wrap" id="industries">

      <div className="eyebrow">
        Industries
      </div>

      <h2 className="section-heading">
        Who we <em>work with.</em>
      </h2>

      <div className="cards sectors-new">

        {sectors.map(([name,id,text],i)=>(

          <div key={id} data-aos="fade-up">

            <a
              href="#contact"
              className="tile"
              onClick={()=>choose(name)}
            >

              <b>0{i+1}</b>

              <h3>{name}</h3>

              <p>{text}</p>

              <strong>
                Discuss my business &rarr;
              </strong>

            </a>

          </div>

        ))}

      </div>

    </section>
  )
}
