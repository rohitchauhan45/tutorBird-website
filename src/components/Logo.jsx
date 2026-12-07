import { Link } from 'react-router-dom'

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`logo-mark text-2xl md:text-[1.65rem] shrink-0 ${className}`} aria-label="Raven home">
      Raven<span>.</span>
    </Link>
  )
}
