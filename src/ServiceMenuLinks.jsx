import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { serviceCatalog } from './serviceCatalog'

export default function ServiceMenuLinks() {
  return (
    <>
      <Link to="/services/">All services <ArrowUpRight size={16} aria-hidden="true" /></Link>
      {serviceCatalog.map(({ name, slug }) => (
        <Link key={slug} to={`/services/${slug}/`}>
          {name} <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      ))}
    </>
  )
}
