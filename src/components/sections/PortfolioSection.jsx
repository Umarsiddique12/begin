import { ArrowUpRight, Check } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/siteData'
import { hashHref } from '../../utils/navigation'

function ProjectVisual({ type }) {
  if (type === 'chat') {
    return (
      <div className="h-full min-h-72 rounded-xl bg-brand-50 p-5 sm:p-7">
        <div className="h-full rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <span className="h-9 w-9 rounded-lg bg-brand-600" />
            <div>
              <div className="h-2 w-24 rounded-full bg-slate-300" />
              <div className="mt-2 h-1.5 w-16 rounded-full bg-slate-100" />
            </div>
          </div>
          <div className="mt-5 max-w-[82%] rounded-xl rounded-bl-sm bg-slate-100 p-3 text-xs leading-5 text-slate-600">
            Hello! How can I help with your account today?
          </div>
          <div className="ml-auto mt-3 max-w-[76%] rounded-xl rounded-br-sm bg-brand-600 p-3 text-xs leading-5 text-white">
            I need help tracking my latest request.
          </div>
          <div className="mt-3 max-w-[82%] rounded-xl rounded-bl-sm bg-slate-100 p-3 text-xs leading-5 text-slate-600">
            I found it. I have sent the latest update to your workspace.
          </div>
        </div>
      </div>
    )
  }

  if (type === 'dashboard') {
    return (
      <div className="h-full min-h-72 rounded-xl bg-slate-950 p-5 sm:p-7">
        <div className="flex items-center justify-between">
          <div className="h-2 w-28 rounded-full bg-slate-700" />
          <div className="h-6 w-14 rounded-full bg-brand-600" />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {[68, 42, 84].map((value, index) => (
            <div key={index} className="rounded-lg bg-slate-900 p-3">
              <div className="h-1.5 w-8 rounded-full bg-slate-700" />
              <div className="mt-3 text-lg font-semibold text-white">
                {value}%
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-slate-900 p-4">
          <div className="flex h-28 items-end gap-2">
            {[35, 55, 48, 75, 63, 88, 72, 92].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-sm bg-brand-500"
                style={{ height: `${height}%`, opacity: 0.45 + index * 0.06 }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full min-h-72 rounded-xl bg-slate-50 p-5 sm:p-7">
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-2 w-28 rounded-full bg-slate-300" />
            <div className="mt-2 h-1.5 w-20 rounded-full bg-slate-100" />
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-1 text-[0.625rem] font-semibold text-emerald-700">
            Live
          </span>
        </div>
        <div className="mt-6 flex h-32 items-end gap-2">
          {[38, 52, 46, 66, 58, 78, 70, 86, 92].map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-md bg-brand-500"
              style={{ height: `${height}%`, opacity: 0.35 + index * 0.07 }}
            />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="h-9 rounded-lg bg-brand-50" />
          <div className="h-9 rounded-lg bg-slate-100" />
        </div>
      </div>
    </div>
  )
}

function ProjectDetails({ project }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">
          {project.category}
        </span>
        <project.icon size={18} className="text-slate-400" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-950">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {project.description}
      </p>
      <ul className="mt-5 space-y-2">
        {project.outcomes.map((outcome) => (
          <li
            key={outcome}
            className="flex items-center gap-2 text-xs font-medium text-slate-700"
          >
            <Check size={14} className="text-brand-600" />
            {outcome}
          </li>
        ))}
      </ul>
    </>
  )
}

export default function PortfolioSection() {
  const [featured, ...secondary] = projects

  return (
    <section id="work" className="bg-slate-50 py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeading
              eyebrow="Selected concept work"
              title="How complex needs can become clear, useful products."
              description="These concepts are illustrative. They show the kind of experience, automation and engineering we can create."
            />
            <a
              href={hashHref('/contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:text-brand-900 lg:justify-self-end"
            >
              Discuss a similar project
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <article className="grid overflow-hidden border-y border-slate-200 py-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:py-8">
              <ProjectVisual type={featured.visual} />
              <div className="flex flex-col justify-center pt-6 lg:pt-0">
                <ProjectDetails project={featured} />
              </div>
            </article>
          </Reveal>

          <div className="grid border-b border-slate-200 lg:grid-cols-2">
            {secondary.map((project, index) => (
              <Reveal key={project.title} delay={index * 80}>
                <article
                  className={`py-8 lg:p-8 ${
                    index === 1
                      ? 'border-t border-slate-200 lg:border-l lg:border-t-0'
                      : ''
                  }`}
                >
                  <ProjectVisual type={project.visual} />
                  <div className="pt-6">
                    <ProjectDetails project={project} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
