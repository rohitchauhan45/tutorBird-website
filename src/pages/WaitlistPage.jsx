import { useState } from 'react'
import Mascot from '../components/Mascot.jsx'

export default function WaitlistPage() {
  const [done, setDone] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-paper flex items-start justify-center px-6 pt-20 md:pt-[5.5rem] pb-8">
      <div className="blob blob-teal w-64 h-64 -right-16 -top-10 !opacity-40" />
      <div className="blob blob-violet w-52 h-52 -left-14 bottom-0 !opacity-35" />
      <div className="blob blob-coral w-36 h-36 right-1/4 -bottom-8 !opacity-30" />
      <div className="relative z-10 w-full max-w-md flex flex-col items-center">
        <div className="relative z-20 -mb-5 float-peek">
          <Mascot
            pose="peeking"
            size="lg"
            className="w-[9rem] md:w-[11rem]"
            alt="Raven peeking"
          />
        </div>
        <div className="card w-full p-8 relative z-10">
          <p className="eyebrow mb-2">Launching soon</p>
          <h1 className="text-3xl mb-2">Join the waitlist</h1>
          <p className="text-raven/50 mb-6">
            Be first in line when Raven opens for tutors. Leave your details and we&apos;ll be in touch.
          </p>

          {done ? (
            <p className="text-violet font-semibold text-center py-4">Submit successfully</p>
          ) : (
            <form className="space-y-4" onSubmit={onSubmit}>
              <div>
                <label htmlFor="wl-name" className="block text-sm font-semibold text-raven/50 mb-1.5">
                  Full name <span className="text-coral" aria-hidden="true">*</span>
                </label>
                <input
                  id="wl-name"
                  name="name"
                  required
                  className="field"
                  placeholder="Your name"
                  autoComplete="name"
                />
              </div>
              <div>
                <label htmlFor="wl-email" className="block text-sm font-semibold text-raven/50 mb-1.5">
                  Email <span className="text-coral" aria-hidden="true">*</span>
                </label>
                <input
                  id="wl-email"
                  name="email"
                  type="email"
                  required
                  className="field"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="wl-phone" className="block text-sm font-semibold text-raven/50 mb-1.5">
                  Phone number
                </label>
                <input
                  id="wl-phone"
                  name="phone"
                  type="tel"
                  className="field"
                  placeholder="04xx xxx xxx"
                  autoComplete="tel"
                />
              </div>
              <button type="submit" className="btn btn-teal w-full mt-2">
                Join waitlist
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  )
}
