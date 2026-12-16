import { useEffect, useState } from 'react'
import Mascot from '../components/Mascot.jsx'
import {
  PRIVACY_INTRO,
  PRIVACY_EFFECTIVE,
  PRIVACY_KEY_POINTS,
  PRIVACY_TOC,
  COLLECT_ROWS,
  RETENTION_ROWS,
} from '../data/privacy.js'

function Clause({ n, children }) {
  return (
    <div className="mb-5">
      <div className="grid grid-cols-[2.35rem_minmax(0,1fr)] md:grid-cols-[2.6rem_minmax(0,1fr)] gap-x-1.5 md:gap-x-2">
        <span className="font-semibold text-violet text-[0.98rem] md:text-[1.05rem] leading-[1.65] shrink-0">
          {n}
        </span>
        <div className="min-w-0 text-[0.98rem] md:text-[1.05rem] text-raven leading-[1.65]">
          {children}
        </div>
      </div>
    </div>
  )
}

function BulletList({ items }) {
  return (
    <ul className="mt-2 mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[0.98rem] md:text-[1.05rem] text-raven leading-[1.65]">
          <span className="text-violet mt-2 shrink-0 text-[0.55rem]" aria-hidden="true">●</span>
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Section({ id, title, children, highlight = false }) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 mb-8 last:mb-0 ${
        highlight
          ? 'rounded-2xl !bg-violet/[0.14] border border-violet/30 p-6 md:p-8 shadow-soft'
          : 'px-1 md:px-2'
      }`}
    >
      <h2 className="font-display text-2xl md:text-[1.85rem] text-violet mb-5 pb-2 border-b-2 border-violet/55">
        {title}
      </h2>
      {children}
    </section>
  )
}

const TOC_OFFSET = 130

function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = window.scrollY + el.getBoundingClientRect().top - TOC_OFFSET
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

export default function PrivacyPage() {
  const [activeId, setActiveId] = useState(PRIVACY_TOC[0].id)

  useEffect(() => {
    const updateActive = () => {
      const lastId = PRIVACY_TOC[PRIVACY_TOC.length - 1].id
      const lastEl = document.getElementById(lastId)
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight

      if (
        docHeight - scrollBottom <= 160
        || (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight * 0.45)
      ) {
        setActiveId((prev) => (prev === lastId ? prev : lastId))
        return
      }

      let current = PRIVACY_TOC[0].id
      for (const item of PRIVACY_TOC) {
        const el = document.getElementById(item.id)
        if (!el) continue
        if (el.getBoundingClientRect().top - TOC_OFFSET <= 0) current = item.id
      }
      setActiveId((prev) => (prev === current ? prev : current))
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    const scroller = document.getElementById('privacy-toc-scroll')
    const link = scroller?.querySelector(`[data-toc-id="${activeId}"]`)
    if (!scroller || !link) return

    const linkTop = link.offsetTop
    const linkBottom = linkTop + link.offsetHeight
    const viewTop = scroller.scrollTop
    const viewBottom = viewTop + scroller.clientHeight
    if (linkTop < viewTop + 8) scroller.scrollTop = Math.max(0, linkTop - 8)
    else if (linkBottom > viewBottom - 8) scroller.scrollTop = linkBottom - scroller.clientHeight + 8
  }, [activeId])

  return (
    <main className="relative min-h-screen bg-paper">
      <div className="pointer-events-none absolute -right-10 top-28 w-64 h-64 md:w-80 md:h-80 rounded-full bg-violet/[0.12]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-6 bottom-40 w-48 h-48 md:w-64 md:h-64 rounded-full bg-violet/[0.08]" aria-hidden="true" />
      <div className="pointer-events-none absolute right-1/4 top-[40%] w-56 h-56 rounded-full bg-violet/[0.1]" aria-hidden="true" />

      <header className="page-hero relative">
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl mb-5">Privacy Policy</h1>
            <p className="text-lg md:text-xl text-raven/60 leading-relaxed max-w-xl mb-6">
              {PRIVACY_INTRO}
            </p>
            <p className="text-sm md:text-base text-raven/55">
              Effective date:{' '}
              <span className="inline-flex items-center rounded-full bg-violet/15 text-violet px-3 py-1 font-semibold">
                {PRIVACY_EFFECTIVE}
              </span>
            </p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center w-[9rem] h-[9rem] md:w-[11rem] md:h-[11rem] lg:w-[13rem] lg:h-[13rem] float-card">
              <div
                className="absolute inset-[-8%] rounded-full bg-[#C4B5E8]/35 blur-2xl"
                aria-hidden="true"
              />
              <Mascot
                pose="writing"
                flip
                size="lg"
                className="relative z-10 w-[8.5rem] md:w-[10rem] lg:w-[12rem]"
                alt="Raven writing the privacy policy"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="px-6 md:px-10 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto rounded-[1.6rem] bg-midnight text-white p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl mb-8 !text-white">Key points</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
            {PRIVACY_KEY_POINTS.map((point) => (
              <div key={point.title}>
                <p className="font-semibold text-violet mb-2">{point.title}</p>
                <p className="text-white/70 leading-relaxed">{point.copy}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/45">
            This summary is a guide only. The full policy below applies.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-8 relative z-10 lg:hidden">
        <div className="max-w-7xl mx-auto card p-6">
          <h2 className="font-display text-2xl mb-4">Contents</h2>
          <ol className="space-y-2">
            {PRIVACY_TOC.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="flex gap-2 text-left text-[0.95rem] text-raven/80 hover:text-violet transition-colors"
                >
                  <span className="text-violet font-semibold w-5 shrink-0">{item.n}.</span>
                  <span>{item.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-20 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[20rem_minmax(0,1fr)] gap-8 items-start">
          <aside className="hidden lg:block sticky top-24 z-20 self-start w-full max-w-[20rem]">
            <div
              id="privacy-toc-scroll"
              className="terms-toc-scroll rounded-2xl bg-violet/[0.07] border border-violet/10 p-5 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain"
            >
              <p className="font-display text-xl mb-4 text-raven">Contents</p>
              <nav aria-label="Privacy contents">
                <ol className="space-y-1">
                  {PRIVACY_TOC.map((item) => {
                    const active = activeId === item.id
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          data-toc-id={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`flex w-full gap-2 rounded-lg px-2.5 py-2 text-left text-[0.92rem] leading-snug transition-colors ${
                            active
                              ? 'bg-violet text-white'
                              : 'text-raven/80 hover:bg-violet/10 hover:text-violet'
                          }`}
                        >
                          <span className={`shrink-0 font-semibold ${active ? 'text-white/85' : 'text-violet'}`}>
                            {item.n}.
                          </span>
                          <span>{item.title}</span>
                        </button>
                      </li>
                    )
                  })}
                </ol>
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <Section id="about" title="1. About this policy">
              <Clause n="1.1">
                This Privacy Policy explains how Shreyash Saha and Zayla Trofa trading as Raven Tutors, ABN 93 863 572 833 (Raven, we, us), handle personal information. It covers our website, app, waitlist and related services (the Platform).
              </Clause>
              <Clause n="1.2">
                Personal information means information or an opinion about a person who can reasonably be identified.
              </Clause>
              <Clause n="1.3">
                We use the Australian Privacy Principles in the Privacy Act 1988 (Cth) as our standard for handling personal information.
              </Clause>
              <Clause n="1.4">
                Tutors are independent. They are responsible for how they handle information that they collect or keep outside Raven, such as their own lesson notes.
              </Clause>
            </Section>

            <Section id="collect" title="2. Information we collect">
              <Clause n="2.1">
                What we collect depends on how you use Raven:
              </Clause>
              <div className="mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 overflow-x-auto rounded-xl border border-violet/15">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-violet/[0.08] text-violet">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Who</th>
                      <th className="px-4 py-3 font-semibold">What we may collect</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COLLECT_ROWS.map((row) => (
                      <tr key={row.who} className="border-t border-violet/10">
                        <td className="px-4 py-3 text-raven align-top font-semibold">{row.who}</td>
                        <td className="px-4 py-3 text-raven align-top">{row.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Clause n="2.2">
                If you use the online classroom, RavenAI or session recordings, we also collect the information described in clauses 8 and 9.
              </Clause>
              <Clause n="2.3">
                We do not store full card details. Our payment provider collects these directly.
              </Clause>
              <Clause n="2.4">
                We do not ask for health information or other sensitive information unless we need it. If you choose to share it, such as a learning need that helps a Tutor plan lessons, we use it only for that purpose, with your consent or as the law allows.
              </Clause>
              <Clause n="2.5">
                You can browse our public pages without telling us who you are. If you do not give us information we need, we may not be able to provide an account, booking or other service.
              </Clause>
            </Section>

            <Section id="how-collect" title="3. How we collect information">
              <Clause n="3.1">
                We usually collect information directly from you when you join the waitlist, create an account, make a booking, send a message or contact us.
              </Clause>
              <Clause n="3.2">
                We may also receive information from:
              </Clause>
              <BulletList
                items={[
                  'a Parent, about their child',
                  'Tutors, Parents and Students, through messages, reviews, lesson notes and reports',
                  'payment and identity check providers',
                  'public registers, such as when we check a WWCC',
                  'your device, through cookies and similar tools.',
                ]}
              />
              <Clause n="3.3">
                If you give us information about another person, please make sure you are allowed to share it.
              </Clause>
            </Section>

            <Section id="use" title="4. How we use information">
              <Clause n="4.1">
                We use personal information to:
              </Clause>
              <BulletList
                items={[
                  'run the waitlist and tell you about our launch',
                  'create and manage accounts and Tutor profiles',
                  'help families and Tutors find each other, message, book and pay',
                  'provide lessons, recordings, progress reports, RavenAI and other features you choose',
                  'carry out identity and WWCC checks',
                  'keep people safe, prevent fraud and look into reports or disputes',
                  'provide support, fix problems and improve Raven',
                  'meet our legal, tax and record-keeping duties.',
                ]}
              />
              <Clause n="4.2">
                We do not sell personal information.
              </Clause>
              <Clause n="4.3">
                We will use information for another purpose only if you agree, if you would reasonably expect it and it is related to why we collected it, or if the law requires or allows it.
              </Clause>
            </Section>

            <Section id="children" title="5. Children and young people" highlight>
              <Clause n="5.1">
                Many Students on Raven are under 18. We aim to collect only the information we need about them and to put their best interests first.
              </Clause>
              <Clause n="5.2">
                A Student under 18 may use Raven only with a Parent&apos;s permission, through an account that the Parent creates or approves.
              </Clause>
              <Clause n="5.3">
                Parents can ask us to show them, correct or delete their child&apos;s information. Before we act, we will check that the request comes from a parent or legal guardian. We will also consider the Student&apos;s own views, age and safety.
              </Clause>
              <Clause n="5.4">
                Students can contact us about their own privacy too. We will explain things in plain language.
              </Clause>
              <Clause n="5.5">
                Student profiles are not public. We do not use Students&apos; information for targeted advertising.
              </Clause>
              <Clause n="5.6">
                We will not use a Student&apos;s name, photo, recording or work in our marketing without separate consent from a Parent.
              </Clause>
              <Clause n="5.7">
                If we learn that a child&apos;s information was collected without the permission we need, we will take reasonable steps to delete it, unless we must keep it for safety or legal reasons.
              </Clause>
            </Section>

            <Section id="share" title="6. Who we share information with">
              <Clause n="6.1">
                We share information only where there is a reason to, including with:
              </Clause>
              <BulletList
                items={[
                  'Tutors and families, so they can arrange and hold lessons',
                  'service providers that help us run Raven, such as website hosting, data storage, payments, video, email, identity checks and AI',
                  'our developers, where they need access to build, fix or support the Platform',
                  'professional advisers, such as our lawyer, accountant or insurer',
                  'police, child protection authorities, regulators or courts, where the law requires or allows it, or to prevent a serious threat to someone\'s safety',
                  'a new owner, if Raven is sold or restructured, under protections similar to this policy.',
                ]}
              />
              <Clause n="6.2">
                Payments are handled by Stripe or another payment provider. Their own privacy policy also applies.
              </Clause>
              <Clause n="6.3">
                We ask our service providers to use personal information only to provide their services to us and to keep it secure.
              </Clause>
            </Section>

            <Section id="visibility" title="7. What other people can see">
              <Clause n="7.1">
                Tutor profiles can be seen by people using Raven. They may show the Tutor&apos;s name, photo, subjects, experience, rates, reviews, approximate distance, ID verified tick and whether a WWCC has been provided.
              </Clause>
              <Clause n="7.2">
                We show approximate distance only. We do not show anyone&apos;s exact address on a profile or in search results.
              </Clause>
              <Clause n="7.3">
                For an in-person lesson, the Parent and Tutor may share an address with each other once they arrange it.
              </Clause>
              <Clause n="7.4">
                Reviews may show your first name. Please do not include private details about yourself or a child.
              </Clause>
            </Section>

            <Section id="recordings" title="8. Recordings and transcripts">
              <Clause n="8.1">
                A lesson is recorded or transcribed only if everyone taking part has been told and has agreed beforehand. For a Student under 18, the Parent must also agree.
              </Clause>
              <Clause n="8.2">
                Recordings and transcripts may include voices, faces, names, shared screens, whiteboard work and anything said in the lesson.
              </Clause>
              <Clause n="8.3">
                We use them to let the Student review the lesson, to provide RavenAI and progress reports, and to look into a safety report or dispute.
              </Clause>
              <Clause n="8.4">
                They can be seen by the Parent, Student and Tutor who have access to that lesson. Our staff and providers may access them only when needed for support, safety or legal reasons.
              </Clause>
              <Clause n="8.5">
                You can withdraw your agreement or ask us to delete a recording at any time. We may need to keep a copy for a current safety report, dispute or legal duty.
              </Clause>
            </Section>

            <Section id="ravenai" title="9. RavenAI and automated decisions">
              <Clause n="9.1">
                RavenAI uses information from a Student&apos;s lessons (session data), such as transcripts and the topics covered, to prefill practice questions, flashcards and other study help. It may also use the Student&apos;s year level, subjects, messages and the questions entered into RavenAI.
              </Clause>
              <Clause n="9.2">
                To do this, we send the information needed to an AI provider. We do not allow our AI provider to use it to train its own AI models.
              </Clause>
              <Clause n="9.3">
                Please do not enter private or sensitive information into RavenAI unless it is needed.
              </Clause>
              <Clause n="9.4">
                Computer programs also help put Tutors in order in search results. They may use details such as subject, availability, location and reviews.
              </Clause>
              <Clause n="9.5">
                A person, not a computer program, makes the final decision to refuse, suspend or close an account. You can ask us to review that decision.
              </Clause>
            </Section>

            <Section id="security" title="10. Keeping information secure">
              <Clause n="10.1">
                We take reasonable steps to protect personal information from misuse, loss and unauthorised access. These include encrypted connections and limiting access to people who need it.
              </Clause>
              <Clause n="10.2">
                No online service is completely secure. Please use a strong password, keep it private and tell us quickly if you think someone has accessed your account.
              </Clause>
              <Clause n="10.3">
                If a data breach is likely to cause serious harm, we will tell the people affected and the Office of the Australian Information Commissioner (OAIC), as the law requires.
              </Clause>
            </Section>

            <Section id="retention" title="11. How long we keep information">
              <Clause n="11.1">
                We keep personal information only as long as we need it for the purposes in this policy or to meet a legal duty. As a guide:
              </Clause>
              <div className="mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 overflow-x-auto rounded-xl border border-violet/15">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-violet/[0.08] text-violet">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Information</th>
                      <th className="px-4 py-3 font-semibold">How long we keep it</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RETENTION_ROWS.map((row) => (
                      <tr key={row.info} className="border-t border-violet/10">
                        <td className="px-4 py-3 text-raven align-top font-semibold">{row.info}</td>
                        <td className="px-4 py-3 text-raven align-top">{row.howLong}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Clause n="11.2">
                When we no longer need information, we will take reasonable steps to delete it or remove anything that identifies you.
              </Clause>
            </Section>

            <Section id="cookies" title="12. Cookies and marketing">
              <Clause n="12.1">
                We use cookies and similar tools to keep you logged in, remember your choices, keep Raven secure and understand how the Platform is used.
              </Clause>
              <Clause n="12.2">
                You can block or delete cookies in your browser settings, but some parts of Raven may stop working.
              </Clause>
              <Clause n="12.3">
                We may send you news about Raven if you agree or the law allows it. You can unsubscribe at any time using the link in the message or by contacting us. We may still send important messages about your account or bookings.
              </Clause>
            </Section>

            <Section id="access" title="13. Seeing, correcting or deleting your information">
              <Clause n="13.1">
                You can ask us to show you the personal information we hold about you, correct it or delete it. Email{' '}
                <a href="mailto:tutorsraven@gmail.com" className="text-violet font-semibold hover:underline">
                  tutorsraven@gmail.com
                </a>
                .
              </Clause>
              <Clause n="13.2">
                We will need to confirm who you are first. We aim to reply within 30 days.
              </Clause>
              <Clause n="13.3">
                If we cannot do what you ask, such as where we must keep a record by law or it would affect someone else&apos;s privacy, we will tell you why.
              </Clause>
              <Clause n="13.4">
                Making a request is free. If giving you a copy would take a lot of work, we may charge a reasonable cost and will tell you first.
              </Clause>
            </Section>

            <Section id="complaints" title="14. Privacy questions and complaints">
              <Clause n="14.1">
                If you have a question or think we have mishandled personal information, email{' '}
                <a href="mailto:tutorsraven@gmail.com" className="text-violet font-semibold hover:underline">
                  tutorsraven@gmail.com
                </a>{' '}
                with the subject &quot;Privacy&quot;. Tell us what happened and how you would like it fixed.
              </Clause>
              <Clause n="14.2">
                We will look into it and aim to reply within 30 days.
              </Clause>
              <Clause n="14.3">
                If you are not happy with our reply, you may be able to complain to the OAIC at{' '}
                <a
                  href="https://www.oaic.gov.au"
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet font-semibold hover:underline"
                >
                  oaic.gov.au
                </a>{' '}
                or on 1300 363 992.
              </Clause>
            </Section>

            <Section id="changes" title="15. Changes to this policy">
              <Clause n="15.1">
                We may update this policy as Raven or the law changes. The latest version will always be on this page with its effective date.
              </Clause>
              <Clause n="15.2">
                If a change significantly affects how we use your information, we will tell you by email or through the Platform before it takes effect, and ask for your consent where the law requires it.
              </Clause>
            </Section>
          </div>
        </div>
      </section>
    </main>
  )
}
