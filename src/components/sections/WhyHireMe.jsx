import { whyHireMe } from '../../data/portfolio.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import Heading, { Accent } from '../ui/Heading.jsx'
import Section from '../ui/Section.jsx'

export default function WhyHireMe() {
  return (
    <Section id="about" tone="surface">
      <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-20">
        <div>
          <Heading>
            Why <Accent>Hire me</Accent>?
          </Heading>
          <p className="mt-5 mb-8 max-w-xl text-lg text-muted">{whyHireMe.summary}</p>
          <ButtonLink href="#contact" variant="outline">
            Hire me
          </ButtonLink>
        </div>

        <dl className="grid gap-4 sm:grid-cols-3">
          {whyHireMe.stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse justify-end gap-1 rounded-3xl bg-white p-5 xl:p-6 sm:min-h-44 first:bg-accent-soft"
            >
              <dt className="font-medium">{label}</dt>
              <dd className="text-3xl font-bold xl:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
