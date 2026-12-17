
import { Link, useSearchParams } from 'react-router-dom'
import { services, serviceSlug } from '../data/content'

import {
  Search,
  MousePointer2,
  MapPin,
  Video,
  Users,
  Monitor,
  Radio,
  ArrowUpRight
} from 'lucide-react'

const icons = [
  Search,
  MousePointer2,
  MapPin,
  Video,
  Users,
  Monitor,
  Radio
]

export default function ServicesSection({full=false}){

  const [query] = useSearchParams()
  const selected = query.get('service')

  const list = [...services]

  if(full){
    list.sort(([a],[b]) =>
      Number(serviceSlug(b)===selected) -
      Number(serviceSlug(a)===selected)
    )
  }

  return (
    <section id="services" className="section wrap">

      <div className="eyebrow">
        Our services
      </div>

      <h2 className="section-heading">
        From first click to <em>new customer.</em>
      </h2>

      <div className="cards">

        {list.map((item)=>{

          const [name,text] = item
          const slug = serviceSlug(name)
          const Icon = icons[services.indexOf(item)] || Search

          return (
            <div data-aos="fade-up" key={name}>

              <Link
                className={
                  'tile '+(full && selected===slug?'focus':'')
                }
                to={
                  full
                  ? '/contact/'
                  : '/services/?service='+slug
                }
              >

                <Icon size={32}/>

                <h3>{name}</h3>

                <p>
                  {full ? text : text.split('. ')[0]+'.'}
                </p>

                <strong>
                  {full ? 'Discuss a project' : 'Explore service'}
                  <ArrowUpRight size={18}/>
                </strong>

              </Link>
            </div>
          )
        })}

        <Link
          className="tile feature"
          to={full ? '/contact/' : '/services/'}
        >
          <ArrowUpRight size={40}/>

          <h3>
            {full ? 'Plan a campaign' : 'View all services'}
          </h3>
        </Link>

      </div>

    </section>
  )
}
