import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Mascot from '../components/Mascot.jsx'
import {
  TERMS_INTRO,
  TERMS_EFFECTIVE,
  KEY_POINTS,
  TERMS_TOC,
  CANCELLATION_ROWS,
} from '../data/terms.js'

function Clause({ n, children, callout = false }) {
  const body = (
    <div className="grid grid-cols-[2.35rem_minmax(0,1fr)] md:grid-cols-[2.6rem_minmax(0,1fr)] gap-x-1.5 md:gap-x-2">
      <span className="font-semibold text-violet text-[0.98rem] md:text-[1.05rem] leading-[1.65] shrink-0">
        {n}
      </span>
      <div className="min-w-0 text-[0.98rem] md:text-[1.05rem] text-raven leading-[1.65]">
        {children}
      </div>
    </div>
  )
  if (!callout) return <div className="mb-5">{body}</div>
  return (
    <div className="mb-5 rounded-xl bg-violet/[0.08] border border-violet/15 px-4 py-3">
      {body}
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

function DefinitionList({ items }) {
  return (
    <ul className="mt-2 mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 space-y-2.5">
      {items.map(({ term, copy }) => (
        <li key={term} className="flex gap-2.5 text-[0.98rem] md:text-[1.05rem] text-raven leading-[1.65]">
          <span className="text-violet mt-2 shrink-0 text-[0.55rem]" aria-hidden="true">●</span>
          <span className="min-w-0">
            <strong className="font-semibold text-raven">{term}</strong> {copy}
          </span>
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

export default function TermsPage() {
  const [activeId, setActiveId] = useState(TERMS_TOC[0].id)

  useEffect(() => {
    const updateActive = () => {
      const lastId = TERMS_TOC[TERMS_TOC.length - 1].id
      const lastEl = document.getElementById(lastId)
      const scrollBottom = window.innerHeight + window.scrollY
      const docHeight = document.documentElement.scrollHeight

      // Short final section: activate when near page end or when it enters the upper half
      if (
        docHeight - scrollBottom <= 160
        || (lastEl && lastEl.getBoundingClientRect().top < window.innerHeight * 0.45)
      ) {
        setActiveId((prev) => (prev === lastId ? prev : lastId))
        return
      }

      let current = TERMS_TOC[0].id
      for (const item of TERMS_TOC) {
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
    const scroller = document.getElementById('terms-toc-scroll')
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
            <h1 className="text-4xl md:text-6xl mb-5">Terms and Conditions</h1>
            <p className="text-lg md:text-xl text-raven/60 leading-relaxed max-w-xl mb-6">
              {TERMS_INTRO}
            </p>
            <p className="text-sm md:text-base text-raven/55">
              Effective date:{' '}
              <span className="inline-flex items-center rounded-full bg-violet/15 text-violet px-3 py-1 font-semibold">
                {TERMS_EFFECTIVE}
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
                pose="reading"
                flip
                size="lg"
                className="relative z-10 w-[8.5rem] md:w-[10rem] lg:w-[12rem]"
                alt="Raven reading the terms"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="px-6 md:px-10 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto rounded-[1.6rem] bg-midnight text-white p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl mb-8 !text-white">Key points</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mb-8">
            {KEY_POINTS.map((point) => (
              <div key={point.title}>
                <p className="font-semibold text-violet mb-2">{point.title}</p>
                <p className="text-white/70 leading-relaxed">{point.copy}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-white/45">
            This summary is a guide only. The full Terms below apply.
          </p>
        </div>
      </section>

      <section className="px-6 md:px-10 pb-8 relative z-10 lg:hidden">
        <div className="max-w-7xl mx-auto card p-6">
          <h2 className="font-display text-2xl mb-4">Contents</h2>
          <ol className="space-y-2">
            {TERMS_TOC.map((item) => (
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
              id="terms-toc-scroll"
              className="terms-toc-scroll rounded-2xl bg-violet/[0.07] border border-violet/10 p-5 max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain"
            >
              <p className="font-display text-xl mb-4 text-raven">Contents</p>
              <nav aria-label="Terms contents">
                <ol className="space-y-1">
                  {TERMS_TOC.map((item) => {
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
            <Section id="about" title="1. About us and these Terms">
              <Clause n="1.1">
                The Platform is operated by Shreyash Saha and Zayla Trofa trading as Raven Tutors, ABN 93 863 572 833 (Raven, we, us).
              </Clause>
              <Clause n="1.2">
                By creating an account, joining our waitlist, booking a lesson or otherwise using the Platform, you agree to these Terms. If you do not agree, please do not use the Platform.
              </Clause>
              <Clause n="1.3">
                Our{' '}
                <Link to="/privacy" className="text-violet font-semibold hover:underline">
                  Privacy Policy
                </Link>{' '}
                explains how we handle personal information.
              </Clause>
              <Clause n="1.4">
                In these Terms:
              </Clause>
              <DefinitionList
                items={[
                  { term: 'Parent', copy: 'means a parent or legal guardian who uses the Platform for a Student.' },
                  { term: 'Student', copy: 'means a person who receives, or is looking for, tutoring.' },
                  { term: 'Client', copy: 'means the Parent or adult Student who books and pays for a Lesson.' },
                  { term: 'Tutor', copy: 'means a person who offers tutoring through the Platform.' },
                  { term: 'Lesson', copy: 'means a tutoring, debating or public speaking session arranged through the Platform, online or in person.' },
                  { term: 'Subscription', copy: 'means a paid Raven plan.' },
                ]}
              />
            </Section>

            <Section id="accounts" title="2. Accounts and people under 18">
              <Clause n="2.1">
                You must be 18 or over to create an account yourself, unless clause 2.2 or 2.3 applies.
              </Clause>
              <Clause n="2.2">
                A Student under 18 may use the Platform only with a Parent&apos;s permission and through an account that the Parent creates or approves. The Parent accepts these Terms, makes all bookings and payments, and is responsible for supervising the Student&apos;s use.
              </Clause>
              <Clause n="2.3">
                A Tutor under 18 may use the Platform only if their parent or legal guardian has given us written consent and accepted these Terms.
              </Clause>
              <Clause n="2.4">
                You must give us accurate information, keep it up to date, and keep your password secure. Tell us promptly if you think someone else has used your account.
              </Clause>
              <Clause n="2.5">
                You must not share your account or create an account for someone else without their permission.
              </Clause>
            </Section>

            <Section id="waitlist" title="3. Waitlist">
              <Clause n="3.1">
                Joining the waitlist is free. It does not guarantee an account, a place on the Platform, or any Students or income.
              </Clause>
              <Clause n="3.2">
                We may contact you about your waitlist registration and our launch. You can ask to be removed at any time.
              </Clause>
              <Clause n="3.3">
                Features shown before launch may change.
              </Clause>
            </Section>

            <Section id="marketplace" title="4. Our role as a marketplace">
              <Clause n="4.1">
                Raven provides technology that helps Clients and Tutors find each other, communicate, book, pay and hold Lessons.
              </Clause>
              <Clause n="4.2">
                Tutors are independent. They are not our employees, contractors, agents or partners. Tutors decide their own rates, availability, teaching methods and whether to accept a booking.
              </Clause>
              <Clause n="4.3">
                When a Tutor accepts a booking, the agreement for that Lesson is between the Client and the Tutor. We are not a party to it.
              </Clause>
              <Clause n="4.4">
                We do not supervise Lessons. We do not recommend or endorse any Tutor, or guarantee a Tutor&apos;s qualifications, conduct or suitability, or any mark, ATAR or other result.
              </Clause>
              <Clause n="4.5">
                We remain responsible for the services that we provide ourselves, including the Platform and Subscriptions.
              </Clause>
            </Section>

            <Section id="wwcc" title="5. Working With Children Checks and verification" highlight>
              <Clause n="5.1">
                We highly recommend that every Tutor aged 18 or over holds a current WWCC and adds it to their profile. Raven does not require a WWCC to create a Tutor profile.
              </Clause>
              <Clause n="5.2">
                In New South Wales, adults who tutor children generally need a WWCC by law. Each Tutor is responsible for finding out which laws apply to them, and for holding any clearance they need before they teach. Our sign-up process does not change or replace that duty.
              </Clause>
              <Clause n="5.3">
                Parents can see on a Tutor&apos;s profile whether the Tutor has provided a WWCC. If none is shown, the Tutor has not provided one to us. Parents should ask the Tutor about it before booking.
              </Clause>
              <Clause n="5.4">
                WWCC details are provided by the Tutor. Unless the profile expressly says that we checked them, we have not done so. A WWCC can also change after it is added.
              </Clause>
              <Clause n="5.5">
                We recommend that Parents verify a Tutor&apos;s WWCC themselves with the NSW Office of the Children&apos;s Guardian before the first Lesson.
              </Clause>
              <Clause n="5.6">
                An &quot;ID verified&quot; tick means only that the Tutor completed our identity check at that time. It is not a WWCC, a police check, a reference or a promise that the Tutor is safe or suitable.
              </Clause>
              <Clause n="5.7">
                A Tutor must not give false or out-of-date WWCC, identity or qualification details. A Tutor who is barred from working with children must not use the Platform to teach anyone under 18, and must tell us immediately.
              </Clause>
            </Section>

            <Section id="child-safety" title="6. Child safety">
              <Clause n="6.1">
                Parents decide whether a Tutor and Lesson arrangement is suitable for their child. For in-person Lessons, we recommend that a Parent or another trusted adult is present or nearby, or that the Lesson is held in a public place such as a library.
              </Clause>
              <Clause n="6.2">
                Tutors must keep all contact with Students professional and related to tutoring. Tutors must not:
              </Clause>
              <BulletList
                items={[
                  'ask a Student under 18 to keep any communication secret',
                  "contact a Student under 18 privately outside the Platform without the Parent's knowledge and agreement",
                  'send or request sexual, violent or otherwise inappropriate content',
                  'harass, threaten, discriminate against or harm a Student.',
                ]}
              />
              <Clause n="6.3">
                If someone is in immediate danger, call <strong className="text-raven">000</strong>. Please also report any safety concern to us through the Platform or at{' '}
                <a href="mailto:tutorsraven@gmail.com" className="text-violet font-semibold hover:underline">
                  tutorsraven@gmail.com
                </a>
                . We aim to review reports within 24 hours. We are not an emergency service.
              </Clause>
              <Clause n="6.4">
                We may restrict or suspend an account while we look into a safety concern, and may give information to police, child protection authorities or regulators where the law requires or allows it.
              </Clause>
            </Section>

            <Section id="tutor-responsibilities" title="7. Tutor responsibilities">
              <Clause n="7.1">
                Tutors must:
              </Clause>
              <BulletList
                items={[
                  'describe their identity, experience, qualifications and results truthfully',
                  'provide Lessons with due care and skill, and arrive on time',
                  'follow all laws that apply to them, including child protection, consumer, privacy and tax laws',
                  'manage their own tax, ABN, superannuation and insurance',
                  'keep their rates and availability up to date.',
                ]}
              />
              <Clause n="7.2">
                Tutors must not complete assessments for a Student or help a Student to cheat.
              </Clause>
              <Clause n="7.3">
                We do not guarantee that a Tutor will receive any enquiries, bookings or income.
              </Clause>
            </Section>

            <Section id="bookings" title="8. Bookings, cancellations and lesson refunds">
              <Clause n="8.1">
                A booking is confirmed when the Tutor accepts it through the Platform. The price and details are shown before the Client confirms.
              </Clause>
              <Clause n="8.2">
                Unless the Client and Tutor agree otherwise in writing:
              </Clause>
              <div className="mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 overflow-x-auto rounded-xl border border-violet/15">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-violet/[0.08] text-violet">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Situation</th>
                      <th className="px-4 py-3 font-semibold">What applies</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CANCELLATION_ROWS.map((row) => (
                      <tr key={row.situation} className="border-t border-violet/10">
                        <td className="px-4 py-3 text-raven align-top">{row.situation}</td>
                        <td className="px-4 py-3 text-raven align-top">{row.applies}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Clause n="8.3">
                Tutors are encouraged to waive late cancellation charges for illness or emergencies.
              </Clause>
              <Clause n="8.4">
                If there is a problem with a Lesson, the Client should contact the Tutor first. If they cannot resolve it, either person may contact us within 14 days of the Lesson. We will try to help, but we are not required to decide the dispute.
              </Clause>
              <Clause n="8.5">
                This clause does not limit any refund or other remedy that the law gives a Client.
              </Clause>
            </Section>

            <Section id="payments" title="9. Lesson payments">
              <Clause n="9.1">
                Where in-app payment is available, payments are processed by Stripe or another third-party provider. That provider&apos;s terms also apply. We do not store full card details.
              </Clause>
              <Clause n="9.2">
                The Client authorises the payment provider to charge their payment method for each confirmed Lesson. A payment made through the Platform counts as payment to the Tutor for that Lesson.
              </Clause>
              <Clause n="9.3">
                We do not take a commission from a Tutor&apos;s Lesson rate. Any processing fee or other charge will be shown before it applies.
              </Clause>
              <Clause n="9.4">
                Tutors may need to complete identity checks with the payment provider before they can be paid. Payouts may be delayed by those checks, a refund, a payment dispute or suspected fraud.
              </Clause>
              <Clause n="9.5">
                If a payment is properly refunded or reversed after the Tutor has been paid, the Tutor must repay that amount.
              </Clause>
              <Clause n="9.6">
                Invoices are generated from information entered on the Platform. Tutors must check that their invoices are correct and meet their tax obligations.
              </Clause>
            </Section>

            <Section id="subscriptions" title="10. Subscriptions and free trials">
              <Clause n="10.1">
                We offer free and paid plans for Parents, Students and Tutors. Current plans, prices and features are listed on our{' '}
                <Link to="/pricing" className="text-violet font-semibold hover:underline">Pricing</Link>
                {' '}page.
              </Clause>
              <Clause n="10.2">
                The price, billing period, features and any usage limits are shown before you subscribe. Subscription fees are separate from Lesson fees.
              </Clause>
              <Clause n="10.3">
                New Tutors receive a 30-day free trial of Tutor Premium. We will not charge a Tutor when the trial ends unless they have chosen a paid plan. Without a plan, the Tutor&apos;s profile may be hidden and paid features will stop.
              </Clause>
              <Clause n="10.4">
                A Subscription renews each month or year at the price shown until you cancel. We will remind you before a yearly Subscription renews.
              </Clause>
              <Clause n="10.5">
                You can cancel online at any time through your account settings. Cancellation takes effect at the end of the current billing period, and you keep access until then.
              </Clause>
              <Clause n="10.6">
                We do not give change-of-mind refunds for a part-used billing period. This does not affect your rights under clause 16 or the refunds described in clauses 10.7, 17.4 and 18.2.
              </Clause>
              <Clause n="10.7">
                We will give at least 30 days&apos; notice of a price increase or a significant reduction in paid features. You may cancel before it takes effect. If it takes effect during a period you have already paid for and you cancel because of it, we will refund the unused part.
              </Clause>
              <Clause n="10.8">
                If you subscribe through Apple or Google, that store handles billing, cancellation and refund requests under its own terms. Your legal rights still apply.
              </Clause>
            </Section>

            <Section id="classroom" title="11. Online classroom, recordings and transcripts">
              <Clause n="11.1">
                You are responsible for having a suitable device and internet connection for online Lessons.
              </Clause>
              <Clause n="11.2">
                A Lesson may be recorded or transcribed only if everyone taking part has been told and has agreed beforehand. For a Student under 18, the Parent must also agree.
              </Clause>
              <Clause n="11.3">
                Anyone may refuse or withdraw consent. If that happens, recording must stop. Features that rely on a recording or transcript may then be unavailable.
              </Clause>
              <Clause n="11.4">
                Recordings and transcripts are for the Student&apos;s private study and for Raven features that use them. You must not publish, sell or share them without permission from everyone in them, and from the Parent of anyone under 18.
              </Clause>
              <Clause n="11.5">
                You must not secretly record a Lesson or use another tool to do so.
              </Clause>
              <Clause n="11.6">
                We may use a recording to investigate a safety report or dispute, or where the law requires it. Our{' '}
                <Link to="/privacy" className="text-violet font-semibold hover:underline">
                  Privacy Policy
                </Link>{' '}
                explains how recordings are stored and deleted.
              </Clause>
            </Section>

            <Section id="ravenai" title="12. RavenAI">
              <Clause n="12.1">
                RavenAI uses artificial intelligence to provide features such as practice questions, flashcards, message drafts and classroom assistance. It may use information from your profile, Lessons and transcripts to do this.
              </Clause>
              <Clause n="12.2">
                RavenAI can make mistakes. Its output may be incorrect, incomplete or different from the current syllabus. Check important information with a Tutor, teacher or official NESA materials.
              </Clause>
              <Clause n="12.3">
                RavenAI is a study aid. It does not replace a teacher or professional advice, and does not guarantee results.
              </Clause>
              <Clause n="12.4">
                Students must follow their school&apos;s and NESA&apos;s rules on AI use and academic honesty. You must not use RavenAI to cheat, create harmful content or enter another person&apos;s private information without permission.
              </Clause>
            </Section>

            <Section id="reviews" title="13. Reviews and your content">
              <Clause n="13.1">
                You keep ownership of the content you upload, including profiles, messages, reviews and learning materials. You allow us to host, copy, display and adapt it only as needed to operate, secure and improve the Platform.
              </Clause>
              <Clause n="13.2">
                We will not use a Student&apos;s name, image, recording or work in advertising without separate consent. For a Student under 18, that consent must come from a Parent.
              </Clause>
              <Clause n="13.3">
                You must have the right to upload your content, and it must be lawful and accurate.
              </Clause>
              <Clause n="13.4">
                Reviews must be honest and based on a real experience. We may remove a review that is fake, abusive, unlawful or discloses private information. We will not remove one simply because it is negative.
              </Clause>
              <Clause n="13.5">
                The Platform, the Raven name, logo and mascot, and our software belong to us or our licensors. You may use them only as needed to use the Platform normally.
              </Clause>
            </Section>

            <Section id="acceptable-use" title="14. Acceptable use">
              <Clause n="14.1">
                You must not:
              </Clause>
              <BulletList
                items={[
                  'break the law or help someone else to do so',
                  'impersonate a person or give misleading information',
                  'bully, harass, threaten or discriminate against anyone',
                  'upload malware, scrape data or try to access another account',
                  'interfere with or reverse engineer the Platform, except where the law allows it',
                  "use another person's contact details for spam or any purpose unrelated to tutoring",
                  'post fake reviews or misuse the reporting system.',
                ]}
              />
            </Section>

            <Section id="third-party" title="15. Third-party services and app stores">
              <Clause n="15.1">
                The Platform may use or link to third-party services such as payment, video, map and AI providers. Their own terms may apply when you deal with them directly.
              </Clause>
              <Clause n="15.2">
                If you download our app from Apple or Google, these Terms are between you and Raven, not the app store. The app store is not responsible for the app or its support. You must also follow the app store&apos;s rules. Apple and its subsidiaries may enforce these Terms against users of the Apple version of the app.
              </Clause>
            </Section>

            <Section id="liability" title="16. Consumer rights and liability">
              <Clause n="16.1">
                Nothing in these Terms excludes, restricts or changes any right or remedy under the Australian Consumer Law or another law that cannot be excluded. This includes guarantees that our services will be provided with due care and skill. The rest of this clause applies only to the extent the law allows.
              </Clause>
              <Clause n="16.2">
                Because Tutors are independent, the Tutor is responsible for the Lessons they provide and for their own conduct. We are not liable for loss caused by a Tutor, Client or Student, or by something outside our reasonable control. We are liable only to the extent that the loss was caused by our own fault, including a Platform fault that we are responsible for.
              </Clause>
              <Clause n="16.3">
                We take reasonable care to keep the Platform working and secure, but do not promise that it will always be available or free of errors.
              </Clause>
              <Clause n="16.4">
                Neither you nor we are liable to the other for loss that was not a reasonably foreseeable result of a breach, or to the extent that the other person caused it or could reasonably have reduced it.
              </Clause>
              <Clause n="16.5">
                Subject to clauses 16.1 and 16.6, our total liability to you, and your total liability to us, is limited to the greater of:
              </Clause>
              <BulletList
                items={[
                  'the Subscription fees you paid us in the 12 months before the event that caused the loss',
                  'AUD $500.',
                ]}
              />
              <p className="mb-5 ml-[2.35rem] md:ml-[2.6rem] pl-1.5 md:pl-2 text-[0.98rem] md:text-[1.05rem] text-raven leading-[1.65]">
                This limit does not apply to fees or refunds that are owed.
              </p>
              <Clause n="16.6">
                Nothing in these Terms limits liability for death or personal injury caused by negligence, for fraud or deliberate wrongdoing, or for anything else that cannot legally be limited.
              </Clause>
            </Section>

            <Section id="ending" title="17. Ending or suspending an account">
              <Clause n="17.1">
                You may close your account at any time through your account settings or by contacting us. Please cancel any app store subscription separately.
              </Clause>
              <Clause n="17.2">
                We may suspend or close an account if you seriously or repeatedly break these Terms, if we reasonably believe there is a safety, fraud or legal risk, or if the law requires it.
              </Clause>
              <Clause n="17.3">
                Where reasonable and safe, we will tell you why and give you a chance to respond or fix the problem first. You may ask us to review our decision.
              </Clause>
              <Clause n="17.4">
                If we close your account and you have not broken these Terms, we will refund the unused part of any prepaid Subscription.
              </Clause>
              <Clause n="17.5">
                Closing an account does not cancel amounts already owed, including any refund owed to you. Clauses that are meant to continue, such as those about recordings, content and liability, will still apply.
              </Clause>
            </Section>

            <Section id="changes" title="18. Changes to the Platform and these Terms">
              <Clause n="18.1">
                We may update these Terms to reflect changes to the law, our services or security needs. We will give at least 30 days&apos; notice of any change that significantly affects your rights, unless the law or an urgent safety issue requires it sooner.
              </Clause>
              <Clause n="18.2">
                If you do not agree with a significant change, you may close your account before it takes effect. We will refund the unused part of any prepaid Subscription.
              </Clause>
              <Clause n="18.3">
                Changes do not apply to disputes or Lessons that took place before the change.
              </Clause>
            </Section>

            <Section id="complaints" title="19. Complaints and disputes">
              <Clause n="19.1">
                Please contact us first at{' '}
                <a href="mailto:tutorsraven@gmail.com" className="text-violet font-semibold hover:underline">
                  tutorsraven@gmail.com
                </a>
                {' '}so that we can try to resolve the problem. We aim to respond to complaints about our services within 10 business days.
              </Clause>
              <Clause n="19.2">
                You can also contact NSW Fair Trading or your local consumer protection agency at any time. Nothing in this clause prevents either of us from going to a court or tribunal.
              </Clause>
              <Clause n="19.3">
                These Terms are governed by the laws of New South Wales, Australia. The courts and tribunals of New South Wales may hear disputes. If you are a consumer elsewhere in Australia, you keep any right to bring a claim where you live.
              </Clause>
            </Section>

            <Section id="general" title="20. General">
              <Clause n="20.1">
                If part of these Terms cannot be enforced, the rest continues to apply.
              </Clause>
              <Clause n="20.2">
                If either of us delays in enforcing a right, that does not mean the right has been given up.
              </Clause>
              <Clause n="20.3">
                We may transfer these Terms to a new owner or company that takes over the Platform, if your rights are not reduced. We will tell you if this happens. You may not transfer your account without our agreement.
              </Clause>
              <Clause n="20.4">
                We may send notices by email or through the Platform.
              </Clause>
            </Section>
          </div>
        </div>
      </section>
    </main>
  )
}
