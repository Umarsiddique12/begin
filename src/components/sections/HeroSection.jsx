import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CircleCheck,
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  Workflow,
} from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { hashHref } from '../../utils/navigation'

function HeroVisual() {
  const workflowRows = [
    {
      title: 'Customer inquiry',
      detail: 'Understand intent and route to the right team',
      state: 'Automated',
    },
    {
      title: 'Internal request',
      detail: 'Collect details and start the approval flow',
      state: 'In review',
    },
    {
      title: 'Daily operations',
      detail: 'Summarise activity and prepare the next action',
      state: 'Ready',
    },
  ]

  return (
    <div className="relative mx-auto max-w-2xl">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_90px_rgba(15,23,42,0.14)]">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              <LayoutDashboard size={16} />
            </span>
            <div>
              <p className="text-xs font-semibold text-slate-900">
                Business workspace
              </p>
              <p className="mt-0.5 text-[0.625rem] text-slate-500">
                Intelligent operations
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[0.625rem] font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live
          </span>
        </div>

        <div className="grid sm:grid-cols-[4.5rem_1fr]">
          <div className="hidden border-r border-slate-200 bg-slate-50 p-3 sm:block">
            <div className="space-y-2">
              {[LayoutDashboard, Workflow, MessageSquare, Bot].map(
                (Icon, index) => (
                  <span
                    key={index}
                    className={`grid h-9 w-9 place-items-center rounded-lg ${
                      index === 0
                        ? 'bg-brand-600 text-white'
                        : 'text-slate-400'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-900">
                  Workflow overview
                </p>
                <p className="mt-1 text-[0.625rem] text-slate-500">
                  A clear view of your connected operations
                </p>
              </div>
              <span className="rounded-md border border-slate-200 px-2 py-1 text-[0.625rem] font-medium text-slate-500">
                This week
              </span>
            </div>

            <div className="mt-5 space-y-2">
              {workflowRows.map((row, index) => (
                <div
                  key={row.title}
                  className="grid gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                        index === 0
                          ? 'bg-brand-50 text-brand-600'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {index === 0 ? (
                        <Sparkles size={15} />
                      ) : (
                        <CircleCheck size={15} />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {row.title}
                      </p>
                      <p className="mt-1 text-[0.625rem] leading-4 text-slate-500">
                        {row.detail}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`justify-self-start rounded-full px-2 py-1 text-[0.625rem] font-semibold sm:justify-self-end ${
                      row.state === 'Automated'
                        ? 'bg-brand-50 text-brand-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {row.state}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_0.8fr]">
              <div className="rounded-xl bg-slate-950 p-4 text-white">
                <div className="flex items-center gap-2">
                  <Bot size={16} className="text-brand-300" />
                  <p className="text-xs font-semibold">AI assistant</p>
                </div>
                <p className="mt-3 text-[0.625rem] leading-4 text-slate-300">
                  “Three repetitive workflows are ready to be simplified.”
                </p>
              </div>
              <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
                <p className="text-[0.625rem] font-semibold uppercase tracking-wider text-brand-700">
                  Next action
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-900">
                  Review automation opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-100 bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="subtle-grid absolute inset-0 opacity-40" />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              <Sparkles size={14} aria-hidden="true" />
              Intelligent software for modern businesses
            </p>
            <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-5xl lg:text-[4.75rem] lg:leading-[1.02]">
              Technology Built Around Your Business.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              We design intelligent software, automate complex workflows, and
              build customised AI solutions that help businesses work smarter.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={hashHref('/contact')}>
                Start a project
                <ArrowRight size={17} aria-hidden="true" />
              </Button>
              <Button href={hashHref('/services')} variant="secondary">
                Explore services
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              {[
                'Personalised AI',
                'Custom software',
                'Practical automation',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-600" />
                  {item}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
