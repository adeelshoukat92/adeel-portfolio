import { moreProjects } from '../../data/portfolio.js'
import ArrowLink from '../ui/ArrowLink.jsx'
import Heading, { Accent } from '../ui/Heading.jsx'
import ProjectImage from '../ui/ProjectImage.jsx'
import Section from '../ui/Section.jsx'
import Tag from '../ui/Tag.jsx'

export default function MoreProjects() {
  return (
    <Section id="more-projects">
      <Heading>
        More <Accent>Projects</Accent>
      </Heading>

      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
        {moreProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </ul>
    </Section>
  )
}

function ProjectCard({ project }) {
  const { name, url, tag, summary } = project

  return (
    <li className="sm:max-lg:first:col-span-2 lg:col-span-2 lg:nth-[-n+2]:col-span-3">
      <div className="relative mb-5">
        <ProjectImage
          project={project}
          sizes="(min-width: 1024px) 590px, 100vw"
          className={`h-60 w-full rounded-4xl lg:h-72 ${url ? 'notch' : ''}`}
        />
        {url ? (
          <ArrowLink
            href={url}
            label={`Visit ${name}`}
            size="lg"
            tone="ink"
            className="absolute right-0 bottom-0"
          />
        ) : null}
      </div>
      <Tag>{tag}</Tag>
      <h3 className="mt-3 text-2xl font-bold">{name}</h3>
      <p className="mt-1 max-w-md text-muted">{summary}</p>
    </li>
  )
}
