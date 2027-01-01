import { useId } from 'react'
import { jobSheet } from '../../data/portfolio.js'
import useJobStage from '../../hooks/useJobStage.js'
import Heading, { Accent } from '../ui/Heading.jsx'
import Section from '../ui/Section.jsx'

const { jobId, details, stages } = jobSheet

export default function JobDemo() {
  return (
    <Section id="demo" tone="dark">
      <div className="mx-auto max-w-2xl text-center">
        <Heading>
          See How <Accent>A Job Moves</Accent>
        </Heading>
        <p className="mt-4 text-lg text-white/80">
          A small interactive demo based on MobileWash Pro. Step a sample job from estimate to
          payment.
        </p>
      </div>
      <JobSheet />
    </Section>
  )
}

function JobSheet() {
  const panelId = useId()
  const { index, stage, isLast, setIndex, onKeyDown } = useJobStage(stages)
  const rows = [
    ...details,
    { term: 'Status', value: stage.status },
    { term: 'Technician', value: stage.tech },
    { term: 'When', value: stage.when },
  ]

  return (
    <div className="mx-auto mt-10 max-w-4xl rounded-4xl bg-white p-4 text-ink sm:p-8">
      <p className="flex justify-between gap-4 font-semibold">
        <span className="text-muted">Sample data</span>
        {jobId}
      </p>

      <div
        role="tablist"
        aria-label="Job stages"
        onKeyDown={onKeyDown}
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5"
      >
        {stages.map(({ id, name }, i) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-controls={panelId}
            tabIndex={i === index ? 0 : -1}
            onClick={() => setIndex(i)}
            className="rounded-full bg-surface px-3 py-2.5 font-semibold transition-colors last:max-sm:col-span-2 hover:bg-accent-soft aria-selected:bg-accent"
          >
            {name}
          </button>
        ))}
      </div>

      <div id={panelId} role="tabpanel" aria-label={stage.name} className="mt-6 grid gap-6 md:grid-cols-2">
        <dl className="divide-y divide-ink/10">
          {rows.map(({ term, value }) => (
            <div key={term} className="flex justify-between gap-4 py-2.5">
              <dt className="text-muted">{term}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-surface p-6">
          <p className="min-h-32 text-lg">{stage.note}</p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={isLast}
              onClick={() => setIndex(index + 1)}
              className="rounded-full bg-ink px-6 py-3 font-bold text-white disabled:cursor-default disabled:opacity-40"
            >
              Next stage
            </button>
            <button
              type="button"
              onClick={() => setIndex(0)}
              className="rounded-full border border-ink px-6 py-3 font-bold"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
