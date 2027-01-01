import { HiCheckBadge, HiEnvelope, HiMapPin } from 'react-icons/hi2'
import { site } from '../../data/portfolio.js'
import useCopied from '../../hooks/useCopied.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import Heading, { Accent } from '../ui/Heading.jsx'
import Section from '../ui/Section.jsx'

export default function Contact() {
  const { copied, copy } = useCopied()

  return (
    <Section id="contact">
      <div className="mx-auto max-w-3xl text-center">
        <Heading>
          Have an Awesome Project Idea? <Accent>Let’s Discuss</Accent>
        </Heading>

        <div className="mt-8 flex flex-col items-center gap-4 rounded-4xl border border-ink/10 p-4 shadow-lg shadow-ink/5 md:flex-row md:rounded-full md:p-2.5">
          <span
            className="grid size-12 shrink-0 place-items-center rounded-full bg-accent-soft/40 text-2xl text-accent-deep"
            aria-hidden
          >
            <HiEnvelope />
          </span>
          <p className="font-semibold break-all sm:text-lg md:mr-auto">{site.email}</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => copy(site.email)}
              className="min-w-24 rounded-full px-5 py-3 font-bold hover:bg-surface"
            >
              <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <ButtonLink href={`mailto:${site.email}`}>Email me</ButtonLink>
          </div>
        </div>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 font-medium text-muted">
          <li className="flex items-center gap-2">
            <HiMapPin aria-hidden /> {site.location}
          </li>
          <li className="flex items-center gap-2">
            <HiCheckBadge aria-hidden /> Open to full-stack and backend roles
          </li>
        </ul>
      </div>
    </Section>
  )
}
