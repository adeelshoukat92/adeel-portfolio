import { useId, useState } from 'react'
import { HiBars3, HiXMark } from 'react-icons/hi2'
import { nav } from '../../data/portfolio.js'
import SmartLink from '../ui/SmartLink.jsx'
import Logo from './Logo.jsx'

const half = Math.ceil(nav.length / 2)

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const MenuIcon = open ? HiXMark : HiBars3

  return (
    <header className="absolute inset-x-0 top-0 z-30 mx-auto max-w-7xl px-5 pt-5 text-white sm:px-8 lg:px-10">
      <nav aria-label="Primary">
        <div className="flex items-center justify-between rounded-full bg-ink p-2 lg:gap-10">
          <NavGroup items={nav.slice(0, half)} />
          <Logo />
          <NavGroup items={nav.slice(half)} />

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen(!open)}
          >
            <MenuIcon aria-hidden size={22} />
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        <ul id={menuId} hidden={!open} className="mt-2 rounded-4xl bg-ink p-3 lg:hidden">
          {nav.map(({ href, label }) => (
            <li key={href}>
              <SmartLink
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-full px-5 py-3 font-semibold hover:text-accent"
              >
                {label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function NavGroup({ items }) {
  return (
    <ul className="hidden flex-1 items-center justify-between lg:flex">
      {items.map(({ href, label }) => (
        <li key={href}>
          <SmartLink
            href={href}
            className={`block rounded-full px-6 py-3.5 transition-colors ${
              href === '#top' ? 'bg-accent font-bold text-ink' : 'font-medium hover:text-accent'
            }`}
          >
            {label}
          </SmartLink>
        </li>
      ))}
    </ul>
  )
}
