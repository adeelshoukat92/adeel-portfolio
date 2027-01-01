import { hero } from '../../data/portfolio.js'

/** Decorative code editor card. Text scales with the card so lines never wrap. */
export default function HeroCode({ className = '' }) {
  return (
    <div
      className={`@container overflow-hidden rounded-t-3xl border border-b-0 border-white/15 bg-ink text-white ${className}`}
      aria-hidden
    >
      <div className="flex items-center gap-1.5 border-b border-white/15 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="size-2.5 rounded-full bg-accent-soft" />
        <span className="size-2.5 rounded-full bg-white/40" />
        <span className="ml-2 font-mono text-xs text-white/70">adeel.js</span>
      </div>

      <pre className="px-[5cqw] py-[3cqw] font-mono text-[min(3.5cqw,1.125rem)] leading-normal">
        <span className="text-accent">const</span> adeel = {'{\n'}
        {Object.entries(hero.code).map(([key, value]) => (
          <span key={key}>
            {'  '}
            {key}: <CodeValue value={value} />
            {',\n'}
          </span>
        ))}
        {'}'}
      </pre>
    </div>
  )
}

function CodeValue({ value }) {
  if (typeof value === 'boolean') return <span className="text-accent">{String(value)}</span>

  const text = Array.isArray(value)
    ? `[${value.map((item) => `'${item}'`).join(', ')}]`
    : `'${value}'`
  return <span className="text-accent-soft">{text}</span>
}
