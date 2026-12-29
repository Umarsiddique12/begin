import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import { siteConfig } from '../../config/siteConfig'

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-bottle py-20 text-bone sm:py-28 lg:py-36"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute -right-32 bottom-0 h-[34rem] w-[34rem] rounded-full border border-bone/10"
      />

      <Container className="relative">
        <Reveal variant="mask">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-vermilion" />
            <span className="font-display text-[0.6875rem] font-bold uppercase tracking-[0.26em] text-bone/60">
              Start A Conversation
            </span>
          </div>
          <h2 className="max-w-6xl font-display text-[clamp(3.2rem,9.6vw,8.8rem)] font-bold leading-[0.84] tracking-[-0.06em]">
            EVERY GREAT IDEA
            <br />
            HAS ITS{' '}
            <span className="font-serif-editorial font-medium italic text-vermilion">
              MOMENT.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 border-t border-bone/20 pt-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="max-w-2xl font-serif-editorial text-3xl italic text-bone sm:text-4xl">
              Let's make yours happen.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-bone/65 sm:text-lg">
              Tell us about the challenge, idea or workflow you want to
              transform. We will help define a practical starting point.
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="group mt-8 inline-flex min-h-14 items-center gap-3 bg-vermilion px-7 font-display text-xs font-bold uppercase tracking-[0.18em] text-dark-text transition-colors hover:bg-bone"
            >
              Start a conversation
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="border-t-2 border-bone">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center justify-between border-b border-bone/20 py-5"
              >
                <span className="flex items-center gap-4">
                  <Mail size={18} className="text-vermilion" />
                  <span>
                    <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-bone/45">
                      Email
                    </span>
                    <span className="mt-1 block font-display text-base font-bold">
                      {siteConfig.contact.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-bone/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-vermilion"
                />
              </a>
              <div className="group flex items-center justify-between border-b border-bone/20 py-5">
                <span className="flex items-center gap-4">
                  <Phone size={18} className="text-vermilion" />
                  <span>
                    <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-bone/45">
                      Phone
                    </span>
                    <span className="mt-1 flex flex-col font-display text-base font-bold">
                      {siteConfig.contact.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s/g, '')}`}
                          className="hover:text-vermilion"
                        >
                          {phone}
                        </a>
                      ))}
                    </span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-bone/40 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-vermilion"
                />
              </div>
              <div className="flex items-center gap-4 border-b border-bone/20 py-5">
                <MapPin size={18} className="text-vermilion" />
                <span>
                  <span className="block font-display text-[0.625rem] font-bold uppercase tracking-[0.2em] text-bone/45">
                    Availability
                  </span>
                  <span className="mt-1 block font-display text-base font-bold">
                    {siteConfig.contact.location}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
