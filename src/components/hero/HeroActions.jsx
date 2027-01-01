import { HiArrowUpRight } from 'react-icons/hi2'
import ButtonLink from '../ui/ButtonLink.jsx'

export default function HeroActions() {
  return (
    <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center rounded-full border border-white/50 bg-ink/60 p-2 text-lg whitespace-nowrap text-white backdrop-blur-md">
      <ButtonLink href="#work">
        Portfolio <HiArrowUpRight aria-hidden />
      </ButtonLink>
      <a href="#contact" className="rounded-full px-6 py-3 font-medium underline-offset-4 hover:underline">
        Hire me
      </a>
    </div>
  )
}
