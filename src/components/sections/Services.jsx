import { services } from '../../data/portfolio.js'
import ArrowLink from '../ui/ArrowLink.jsx'
import Heading, { Accent } from '../ui/Heading.jsx'
import ProjectImage from '../ui/ProjectImage.jsx'
import Section from '../ui/Section.jsx'

export default function Services() {
  return (
    <Section id="services" tone="dark">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Heading>
          My <Accent>Services</Accent>
        </Heading>
        <p className="max-w-md text-lg text-white/80">
          Full-stack development for products people rely on every day.
        </p>
      </div>

      <ul className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </ul>
    </Section>
  )
}

function ServiceCard({ title, summary, project }) {
  return (
    <li className="flex flex-col rounded-4xl border border-white/30 bg-white/10 sm:max-lg:flex-row">
      <div className="flex-1">
        <h3 className="border-b border-white/30 p-6 text-2xl font-semibold">{title}</h3>
        <p className="p-6 text-white/85">{summary}</p>
      </div>

      <div className="relative mt-4 sm:max-lg:mt-10 sm:max-lg:w-1/2">
        <div className="absolute inset-x-10 -top-5 h-16 rounded-3xl bg-white/20" aria-hidden />
        <div className="absolute inset-x-5 -top-2.5 h-16 rounded-3xl bg-white/35" aria-hidden />
        <ProjectImage
          project={project}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="notch relative aspect-3/2 w-full rounded-4xl"
        />
        <ArrowLink
          href={project.url}
          label={`Visit ${project.name}`}
          size="lg"
          className="absolute right-0 bottom-0"
        />
      </div>
    </li>
  )
}
