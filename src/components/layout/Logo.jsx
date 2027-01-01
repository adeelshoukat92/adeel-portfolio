import { site } from '../../data/portfolio.js'

export default function Logo() {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 rounded-full text-xl font-bold text-white">
      <span
        className="grid size-11 place-items-center rounded-full bg-accent text-base font-extrabold text-ink"
        aria-hidden
      >
        {site.initials}
      </span>
      {site.firstName}
    </a>
  )
}
