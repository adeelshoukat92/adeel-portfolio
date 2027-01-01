import { projects } from '../../data/portfolio.js'
import useCarousel from '../../hooks/useCarousel.js'
import ArrowLink from '../ui/ArrowLink.jsx'
import ButtonLink from '../ui/ButtonLink.jsx'
import Heading, { Accent } from '../ui/Heading.jsx'
import ProjectImage from '../ui/ProjectImage.jsx'
import Section from '../ui/Section.jsx'
import Tag from '../ui/Tag.jsx'

const slide = 'aspect-4/3 sm:aspect-video w-[88%] shrink-0 snap-start overflow-hidden rounded-3xl border border-ink/10 md:w-[calc(50%-0.75rem)]'

export default function Portfolio() {
  const { trackRef, active, onScroll, goTo } = useCarousel(projects.length)

  return (
    <Section id="work">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <Heading className="max-w-md">
          Let’s have a look at my <Accent>Portfolio</Accent>
        </Heading>
        <ButtonLink href="#more-projects">See all</ButtonLink>
      </div>

      <ul
        ref={trackRef}
        onScroll={onScroll}
        tabIndex={0}
        aria-label="Featured projects"
        className="relative mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto rounded-3xl [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {projects.map((project) => (
          <li key={project.name} className={`relative ${slide}`}>
            <ProjectImage
              project={project}
              sizes="(min-width: 1280px) 590px, (min-width: 768px) 50vw, 88vw"
              className="size-full"
            />
            {project.image ? (
              <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink to-transparent p-5 pt-20 text-3xl font-bold text-white lg:p-7 lg:pt-24 lg:text-4xl">
                {project.name}
              </p>
            ) : null}
          </li>
        ))}
        <li className={slide}>
          <a
            href="#more-projects"
            className="grid size-full place-items-center bg-surface p-6 text-center text-2xl font-bold hover:text-accent-deep"
          >
            More projects below
          </a>
        </li>
      </ul>

      <div className="mt-4 flex justify-center">
        {projects.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-label={`Show ${name}`}
            aria-current={index === active}
            onClick={() => goTo(index)}
            className="group px-1.5 py-3"
          >
            <span className="block h-2.5 w-2.5 rounded-full bg-ink/25 transition-all group-aria-current:w-10 group-aria-current:bg-accent" />
          </button>
        ))}
      </div>

      <ProjectDetails {...projects[active]} />
    </Section>
  )
}

function ProjectDetails({ name, status, url, summary, tags }) {
  return (
    <div className="mx-auto mt-4 min-h-72 max-w-2xl text-center sm:min-h-52" aria-live="polite">
      <ul className="flex flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-center gap-4">
        <h3 className="text-3xl font-bold">
          {name}
          {status ? <span className="ml-2 align-middle text-base text-accent-deep">{status}</span> : null}
        </h3>
        {url ? <ArrowLink href={url} label={`Visit ${name}`} /> : null}
      </div>
      <p className="mt-3 text-lg text-muted">{summary}</p>
    </div>
  )
}
