import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { siteConfig } from '../../config/siteConfig'

const inputClasses =
  'mt-2 w-full border-0 border-b border-white/25 bg-transparent px-0 py-3.5 text-sm text-ivory outline-none transition placeholder:text-ivory/35 focus:border-orange'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-20 sm:py-28 lg:py-36"
    >
      <Container className="relative">
        {/* Monumental Editorial Poster Header */}
        <Reveal variant="mask">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-display text-xs font-bold tabular-nums tracking-[0.22em] text-charcoal">
              [08]
            </span>
            <span className="h-px w-10 bg-orange" aria-hidden="true" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-orange">
              Contact Us
            </span>
          </div>

          <h2 className="font-display text-[clamp(3rem,9.2vw,8.4rem)] font-bold leading-[0.86] tracking-[-0.055em] text-charcoal">
            START{' '}
            <span className="font-serif-editorial font-medium italic tracking-[-0.02em] text-orange">
              with a
            </span>
            <br />
            <span className="inline-block bg-orange px-3 py-1 text-charcoal sm:px-5">
              CONVERSATION
              <span className="text-ivory">.</span>
            </span>
          </h2>
        </Reveal>

        {/* Asymmetric Split Ledger & Charcoal Form Block */}
        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Direct Contact Ledger */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="max-w-md text-lg leading-8 text-charcoal/75 sm:text-xl">
                Share the challenge, idea or workflow you want to transform. We
                will use it to start a practical conversation.
              </p>

              <div className="mt-12 border-t-2 border-charcoal">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-center justify-between gap-4 border-b border-charcoal/20 py-6 transition-colors hover:border-orange"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-ivory text-charcoal transition-colors group-hover:bg-orange">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-muted">
                        Email
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-charcoal sm:text-xl">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-charcoal/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange"
                  />
                </a>

                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                  className="group flex items-center justify-between gap-4 border-b border-charcoal/20 py-6 transition-colors hover:border-orange"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center bg-ivory text-charcoal transition-colors group-hover:bg-orange">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-muted">
                        Phone
                      </p>
                      <p className="mt-1 font-display text-lg font-bold text-charcoal sm:text-xl">
                        {siteConfig.contact.phone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="shrink-0 text-charcoal/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orange"
                  />
                </a>

                <div className="flex items-center gap-4 border-b border-charcoal/20 py-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center bg-ivory text-charcoal">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-[0.625rem] font-bold uppercase tracking-[0.22em] text-muted">
                      Availability
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-charcoal sm:text-xl">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 hidden border-l-2 border-orange pl-5 lg:block">
              <p className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.22em] text-charcoal">
                Built Around Real Outcomes
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                AI automation, custom software, data science &amp; cloud
                engineering tailored directly to your operation.
              </p>
            </div>
          </Reveal>

          {/* Right Charcoal Architectural Inquiry Sheet */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="relative h-full bg-charcoal p-7 text-ivory sm:p-10 lg:p-12">
              {/* Top corner orange architectural bar */}
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 h-2 w-28 bg-orange"
              />

              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[26rem] flex-col items-start justify-center"
                >
                  <span className="grid h-14 w-14 place-items-center bg-orange text-charcoal">
                    <CheckCircle2 size={28} />
                  </span>
                  <h3 className="mt-7 font-display text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
                    Thank you for your message.
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-ivory/70">
                    This is a frontend demonstration, so no information was
                    sent. Connect the form to your preferred service before
                    launch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="editorial-link mt-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-orange"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-8 flex items-center justify-between border-b border-white/15 pb-5">
                    <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.24em] text-ivory">
                      Project Brief
                    </span>
                    <span className="font-display text-[0.625rem] font-bold uppercase tabular-nums tracking-[0.2em] text-orange">
                      Form / 01
                    </span>
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2">
                    <label className="block font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ivory/70">
                      Your name
                      <input
                        required
                        name="name"
                        autoComplete="name"
                        placeholder="Jane Smith"
                        className={inputClasses}
                      />
                    </label>
                    <label className="block font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ivory/70">
                      Work email
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="jane@company.com"
                        className={inputClasses}
                      />
                    </label>
                    <label className="block font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ivory/70">
                      Company
                      <input
                        name="company"
                        autoComplete="organization"
                        placeholder="Company name"
                        className={inputClasses}
                      />
                    </label>
                    <label className="block font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ivory/70">
                      Service
                      <select
                        name="service"
                        className={`${inputClasses} cursor-pointer bg-charcoal`}
                      >
                        <option className="bg-charcoal text-ivory">
                          AI &amp; Business Automation
                        </option>
                        <option className="bg-charcoal text-ivory">
                          Custom Software &amp; Web Development
                        </option>
                        <option className="bg-charcoal text-ivory">
                          AI &amp; Data Science
                        </option>
                        <option className="bg-charcoal text-ivory">
                          Cloud &amp; Digital Solutions
                        </option>
                        <option className="bg-charcoal text-ivory">
                          Not sure yet
                        </option>
                      </select>
                    </label>
                  </div>

                  <label className="mt-7 block font-display text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ivory/70">
                    What would you like to achieve?
                    <textarea
                      required
                      name="message"
                      rows="4"
                      placeholder="Tell us about your goals, users and current challenges..."
                      className={`${inputClasses} resize-y`}
                    />
                  </label>

                  <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-5 text-ivory/50">
                      Demo form only. No data is sent or stored.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex min-h-14 items-center justify-center gap-3 bg-orange px-8 font-display text-xs font-bold uppercase tracking-[0.2em] text-charcoal transition-colors duration-300 hover:bg-ivory"
                    >
                      <span>Send inquiry</span>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
