import { Link } from 'react-router-dom'
import Brand from './Brand'
import { email } from '../data/content'
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Brand />
   <Link to="/">Home</Link>
   <Link to="/services/">Services</Link>
   <Link to="/contact/">Contact</Link>
        <Link to="/work-with-us/">Work with us</Link>
        <a href={'mailto:' + email}>{email}</a>
        <small>© {new Date().getFullYear()} Deovolante Media</small>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}
