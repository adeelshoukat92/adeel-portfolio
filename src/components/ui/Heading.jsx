export default function Heading({ children, className = '' }) {
  return (
    <h2
      className={`text-[clamp(2rem,4.5vw,3.25rem)] leading-tight font-bold tracking-tight text-balance ${className}`}
    >
      {children}
    </h2>
  )
}

export function Accent({ children }) {
  return <span className="text-accent-deep in-data-[tone=dark]:text-accent">{children}</span>
}
