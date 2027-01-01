import { experience } from '../../data/portfolio.js'
import Heading, { Accent } from '../ui/Heading.jsx'
import Section from '../ui/Section.jsx'

export default function Experience() {
  return (
    <Section id="experience">
      <Heading className="text-center">
        My <Accent>Work Experience</Accent>
      </Heading>

      <ol className="mt-10 lg:mt-14">
        {experience.map((item) => (
          <TimelineItem key={item.org} {...item} />
        ))}
      </ol>
    </Section>
  )
}

function TimelineItem({ org, dates, title, summary }) {
  return (
    <li className="group relative grid gap-x-6 gap-y-3 pb-12 pl-14 last:pb-0 md:grid-cols-2 md:gap-x-28 md:pl-0">
      <div
        className="absolute top-8 bottom-0 left-4 border-l-2 border-dashed border-ink/50 group-last:hidden md:left-1/2 md:-translate-x-1/2"
        aria-hidden
      />
      <div
        className="absolute top-0 left-0 size-8 rounded-full border-2 border-dashed border-ink/60 bg-accent bg-clip-content p-1 group-even:bg-ink md:left-1/2 md:-translate-x-1/2"
        aria-hidden
      />

      <div>
        <h3 className="text-2xl font-bold">{org}</h3>
        <p className="mt-1 text-muted">{dates}</p>
      </div>
      <div>
        <p className="text-xl font-bold md:text-2xl">{title}</p>
        {summary ? <p className="mt-1 max-w-md text-muted">{summary}</p> : null}
      </div>
    </li>
  )
}
