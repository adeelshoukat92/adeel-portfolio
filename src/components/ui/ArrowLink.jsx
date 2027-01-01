import { HiArrowUpRight } from 'react-icons/hi2'
import SmartLink from './SmartLink.jsx'

const sizes = { md: 'size-11 text-lg', lg: 'size-16 text-2xl' }
const tones = {
  accent: 'bg-accent text-ink hover:bg-accent-soft',
  ink: 'bg-ink text-white hover:bg-accent hover:text-ink',
}

/** Round icon link. `label` is its accessible name. */
export default function ArrowLink({ href, label, size = 'md', tone = 'accent', className = '' }) {
  return (
    <SmartLink
      href={href}
      aria-label={label}
      className={`grid shrink-0 place-items-center rounded-full transition-colors ${sizes[size]} ${tones[tone]} ${className}`}
    >
      <HiArrowUpRight aria-hidden />
    </SmartLink>
  )
}
