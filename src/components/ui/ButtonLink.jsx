import SmartLink from './SmartLink.jsx'

const variants = {
  primary: 'bg-accent text-ink hover:bg-accent-soft',
  outline: 'border border-ink hover:bg-ink hover:text-white',
}

export default function ButtonLink({ variant = 'primary', className = '', ...props }) {
  return (
    <SmartLink
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
