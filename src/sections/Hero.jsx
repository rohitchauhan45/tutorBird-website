import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { HeroVisual } from '../components/Visuals.jsx'

const FILL_CLASS = 'hero-isolate-fill'
const AWAY_PX = 80

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let filled = true
    let away = false
    el.classList.add(FILL_CLASS)

    const release = () => {
      if (!filled) return
      el.classList.remove(FILL_CLASS)
      filled = false
    }

    const onWheel = (event) => {
      if (event.deltaY > 0) release()
    }

    const onKey = (event) => {
      if (['ArrowDown', 'PageDown', ' ', 'End'].includes(event.key)) release()
    }

    const onScroll = () => {
      if (window.scrollY > AWAY_PX) away = true
      if (away && window.scrollY <= 2) {
        el.classList.add(FILL_CLASS)
        filled = true
        away = false
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchmove', release, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchmove', release)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
      el.classList.remove(FILL_CLASS)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-paper pt-[4.75rem] md:pt-[8rem] pb-8 md:pb-12 px-6 md:px-10"
    >
      <div className="pointer-events-none absolute left-4 md:left-8 top-24 w-28 h-28 md:w-40 md:h-40 rounded-full bg-coral/[0.16]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-6 md:right-10 top-20 w-36 h-36 md:w-48 md:h-48 rounded-full bg-sheen/[0.16]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-16 md:right-28 bottom-8 w-24 h-24 md:w-36 md:h-36 rounded-full bg-violet/[0.14]" aria-hidden="true" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-8 items-start relative z-10">
        <div className="reveal">
          <p className="eyebrow mb-5">LAUNCHING SOON</p>
          <h1 className="logo-mark text-5xl md:text-7xl lg:text-[5.5rem] mb-4" aria-label="Raven">
            Raven<span>.</span>
          </h1>
          <p className="font-display !font-normal !leading-[1.1] text-2xl md:text-3xl lg:text-[3.3rem] text-raven mb-6">
            <span className="block">Learning that</span>
            <span className="block">
              fits <em className="italic text-violet !font-normal">your</em> life.
            </span>
          </p>
          <p className="text-lg md:text-xl text-raven/60 max-w-md leading-relaxed mb-9">
            Personalised tutoring for every stage of learning. HSC subjects, debating, and public speaking, all in one place.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link to="/waitlist" className="btn btn-teal btn-lg">
              Join as a tutor →
            </Link>
            <span
              className="btn btn-outline btn-lg pointer-events-none select-none border-raven/15 text-raven/45 gap-2.5"
              aria-disabled="true"
            >
              For students
              <span className="inline-flex items-center rounded-full bg-violet/15 px-2.5 py-0.5 text-[0.65em] font-semibold uppercase tracking-wide text-violet">
                Coming soon
              </span>
            </span>
          </div>
        </div>
        <div className="reveal">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
