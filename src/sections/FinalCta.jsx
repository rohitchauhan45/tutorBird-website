import StoreBadges from '../components/StoreBadges.jsx'
import Mascot from '../components/Mascot.jsx'

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-10 bg-midnight text-white">
      <div className="blob blob-teal w-56 h-56 left-10 bottom-0 !opacity-35" />

      <div className="max-w-5xl mx-auto relative z-10 flex items-center justify-center gap-6 lg:gap-10">
        <div className="max-w-3xl text-center reveal flex-1 min-w-0">
          <p className="logo-mark text-4xl mb-8 text-white">Raven<span>.</span></p>
          <h2 className="text-3xl md:text-5xl mb-5 text-white">Ready to find the right tutor?</h2>
          <p className="text-xl text-white/55 mb-10 leading-relaxed">
            Join Raven for free. Browse HSC tutors, debating coaches, and public speaking specialists. No fee for access.
          </p>
          <StoreBadges />
        </div>

        <div className="hidden md:flex shrink-0 items-center justify-center translate-y-8">
          <div className="relative flex items-center justify-center w-[11rem] h-[11rem] md:w-[12.5rem] md:h-[12.5rem] xl:w-[14rem] xl:h-[14rem]">
            <div
              className="absolute inset-[4%] rounded-full bg-[#4A3A78]"
              aria-hidden="true"
            />
            <Mascot
              pose="cheering"
              flip
              size="lg"
              className="relative z-10 w-[9rem] md:w-[10.5rem] xl:w-[12rem]"
              alt="Raven cheering"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
