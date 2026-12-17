import { Link } from 'react-router-dom'
export default function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Deovolante Media home">
      <svg viewBox="5 2 58 58" aria-hidden="true" fill="none" strokeWidth="8" strokeLinecap="round">
        <circle cx="25" cy="40" r="13" stroke="currentColor" />
        <path d="M38 53V32" stroke="currentColor" />
        <path d="M38 32C38 19 45 11 57 8" stroke="var(--coral)" />
      </svg>
      <span>deovolante</span>
      <span className="media">media</span>
    </Link>
  )
}
