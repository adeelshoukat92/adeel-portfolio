import { technologies } from '../../data/portfolio.js'

export default function TechMarquee() {
  return (
    <section aria-label="Technologies I use" className="overflow-hidden bg-accent py-10">
      <div className="-mx-4 -rotate-2 bg-white py-3">
        <div className="flex w-max animate-marquee hover:paused">
          <TechList />
          <TechList aria-hidden />
        </div>
      </div>
    </section>
  )
}

function TechList(props) {
  return (
    <ul className="flex" {...props}>
      {technologies.map((name) => (
        <li key={name} className="flex items-center text-2xl font-medium whitespace-nowrap lg:text-3xl">
          {name}
          <span className="px-5 text-accent" aria-hidden>
            ✦
          </span>
        </li>
      ))}
    </ul>
  )
}
