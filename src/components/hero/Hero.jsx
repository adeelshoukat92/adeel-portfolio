import { hero, site } from '../../data/portfolio.js'
import HeroActions from './HeroActions.jsx'
import HeroCode from './HeroCode.jsx'
import Strokes from './Strokes.jsx'

export default function Hero() {
  const { greeting, line, support, stat } = hero

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden pt-28">
      <div className="relative z-10 flex flex-col items-center px-5 text-center">
        <p className="relative rounded-full border border-ink px-5 py-1.5 font-semibold">
          {greeting}
          <Strokes className="-top-6 -right-7 size-8" />
        </p>
        <h1 className="relative mt-3 animate-rise text-[clamp(2.5rem,min(6.2vw,10.5svh),5.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
          I’m <span className="text-accent-deep">{site.firstName}</span>,{' '}
          <span className="block">{site.role}</span>
          <Strokes className="-bottom-14 -left-12 hidden size-16 rotate-180 lg:block" />
        </h1>
      </div>

      <div className="relative mt-4 min-h-96 flex-1 lg:min-h-72 lg:mt-1">
        <div className="absolute bottom-0 left-1/2 flex aspect-2/1 h-[90%] -translate-x-1/2 items-end justify-center rounded-t-full bg-accent-soft lg:max-h-80 xl:max-h-96 2xl:max-h-104">
          <HeroCode className="h-[86%] w-[60%] max-w-[calc(100vw-2.5rem)] animate-rise" />
        </div>
        <HeroActions />
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-start justify-between gap-6 px-5 py-8 sm:px-8 lg:absolute lg:inset-x-0 lg:top-[56%] lg:px-10 lg:py-0">
        <div className="max-w-68 lg:max-w-56 xl:max-w-68">
          <p className="text-lg leading-snug font-bold">{line}</p>
          <p className="mt-2 leading-snug font-medium text-muted">{support}</p>
        </div>
        <p className="shrink-0 text-right">
          <span className="block text-3xl leading-none font-bold lg:text-5xl">{stat.value}</span>
          <span className="mt-1 block font-medium lg:text-lg">{stat.label}</span>
        </p>
      </div>
    </section>
  )
}
