import StoreBadges from '../components/StoreBadges.jsx'
import Mascot from '../components/Mascot.jsx'

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-10 bg-midnight text-white">
      <div className="blob blob-teal w-56 h-56 left-10 bottom-0 !opacity-35" />

      <div className="pointer-events-none absolute top-12 right-36 md:top-14 md:right-52 xl:right-64 z-10 hidden md:block">
        <div className="relative flex items-center justify-center w-[9rem] h-[9rem] md:w-[11rem] md:h-[11rem] float-card">
          <div
            className="absolute inset-[4%] rounded-full bg-[#C4B5E8]/30 blur-xl"
            aria-hidden="true"
          />
          <Mascot
            pose="cheering"
            flip
            size="lg"
            className="relative z-10 w-[9rem] md:w-[11rem]"
            alt="Raven cheering"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10 reveal">
        <p className="logo-mark text-4xl mb-8 text-white">Raven<span>.</span></p>
        <h2 className="text-3xl md:text-5xl mb-5 text-white">Ready to find the right tutor?</h2>
        <p className="text-xl text-white/55 mb-10 leading-relaxed">
          Join Raven for free. Browse HSC tutors, debating coaches, and public speaking specialists. No fee for access.
        </p>
        <StoreBadges />
      </div>
    </section>
  )
}
