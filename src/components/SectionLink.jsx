import { Link, useLocation } from 'react-router-dom'

/** Maps clean paths to home section ids. */
export const SECTION_PATHS = {
  '/find-a-tutor': 'find-a-tutor',
  '/how-it-works': 'how-it-works',
  '/hsc-specialties': 'hsc-specialties',
}

export default function SectionLink({ to, children, className = '', onClick }) {
  const { pathname } = useLocation()
  const active = pathname === to

  return (
    <Link
      to={to}
      className={`${className} ${active ? 'is-active' : ''}`.trim()}
      onClick={onClick}
    >
      {children}
    </Link>
  )
}
