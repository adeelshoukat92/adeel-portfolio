import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { HiArrowUpRight } from 'react-icons/hi2'
import { hero, nav, site } from '../../data/portfolio.js'
import ButtonLink from '../ui/ButtonLink.jsx'
import SmartLink from '../ui/SmartLink.jsx'
import Logo from './Logo.jsx'

const year = new Date().getFullYear()

const socials = [
  { href: site.github, label: 'GitHub', Icon: FaGithub },
  { href: site.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
]

export default function Footer() {
  return (
    <footer className="rounded-t-4xl bg-ink text-white lg:rounded-t-[3rem]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-5 py-12">
          <p className="text-[clamp(2rem,4.5vw,3.25rem)] leading-tight font-bold">Let’s connect</p>
          <ButtonLink href={`mailto:${site.email}`}>
            Hire me <HiArrowUpRight aria-hidden />
          </ButtonLink>
        </div>

        <div className="grid gap-10 border-y border-white/20 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:max-lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-md text-white/80">
              {hero.line} {hero.support}
            </p>
            <ul className="mt-5 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <SmartLink
                    href={href}
                    aria-label={label}
                    className="grid size-11 place-items-center rounded-full bg-white/10 text-xl hover:bg-accent hover:text-ink"
                  >
                    <Icon aria-hidden />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-bold text-accent">Navigation</h2>
            <ul className="mt-3">
              {nav.map(({ href, label }) => (
                <li key={href}>
                  <SmartLink href={href} className="inline-block py-1.5 hover:text-accent">
                    {label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-bold text-accent">Contact</h2>
            <a href={`mailto:${site.email}`} className="mt-3 inline-block py-1.5 break-all hover:text-accent">
              {site.email}
            </a>
            <p className="py-1.5">{site.location}</p>
          </div>
        </div>

        <p className="py-6 text-white/70">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  )
}
