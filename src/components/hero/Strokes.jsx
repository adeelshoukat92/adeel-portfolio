export default function Strokes({ className = '' }) {
  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinecap="round"
      className={`pointer-events-none absolute text-accent-soft ${className}`}
      aria-hidden
    >
      <path d="M8 30C12 21 12 13 9 5" />
      <path d="M21 37C31 29 38 20 42 8" />
      <path d="M27 50C37 50 46 47 54 41" />
    </svg>
  )
}
