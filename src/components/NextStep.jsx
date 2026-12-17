import { Link } from 'react-router-dom'
export default function NextStep({ to, label }) {
  return (
    <div className="next-step wrap">
      <Link to={to} className="button dark">
        {label}
      </Link>
      <Link to="/contact/" className="button primary">
        Book a strategy call
      </Link>
    </div>
  )
}
