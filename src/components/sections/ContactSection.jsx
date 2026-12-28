import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Button from '../ui/Button'
import { siteConfig } from '../../config/siteConfig'

const inputClasses =
  'mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Contact us"
              title="Start with a conversation."
              description="Share the challenge, idea or workflow you want to transform. We will use it to start a practical conversation."
            />

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-200"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-200"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <Phone size={18} />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </a>
              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-600">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500">Availability</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {siteConfig.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] sm:p-8">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-96 flex-col items-center justify-center text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={26} />
                  </span>
                  <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                    Thank you for your message.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
                    This is a frontend demonstration, so no information was sent.
                    Connect the form to your preferred service before launch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-brand-700 hover:text-brand-900"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-medium text-slate-700">
                      Your name
                      <input
                        required
                        name="name"
                        autoComplete="name"
                        placeholder="Jane Smith"
                        className={inputClasses}
                      />
                    </label>
                    <label className="text-sm font-medium text-slate-700">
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
                    <label className="text-sm font-medium text-slate-700">
                      Company
                      <input
                        name="company"
                        autoComplete="organization"
                        placeholder="Company name"
                        className={inputClasses}
                      />
                    </label>
                    <label className="text-sm font-medium text-slate-700">
                      Service
                      <select name="service" className={inputClasses}>
                        <option>AI & Business Automation</option>
                        <option>Custom Software & Web Development</option>
                        <option>AI & Data Science</option>
                        <option>Cloud & Digital Solutions</option>
                        <option>Not sure yet</option>
                      </select>
                    </label>
                  </div>
                  <label className="mt-5 block text-sm font-medium text-slate-700">
                    What would you like to achieve?
                    <textarea
                      required
                      name="message"
                      rows="5"
                      placeholder="Tell us about your goals, users and current challenges..."
                      className={`${inputClasses} resize-y`}
                    />
                  </label>
                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-5 text-slate-500">
                      Demo form only. No data is sent or stored.
                    </p>
                    <Button type="submit">
                      Send inquiry
                      <ArrowRight size={17} aria-hidden="true" />
                    </Button>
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
