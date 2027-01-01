/** Responsive screenshot, or a branded placeholder when the project has none. */
export default function ProjectImage({ project, sizes, className = '' }) {
  const { image, name } = project

  if (!image) {
    return (
      <div
        className={`grid place-items-center bg-linear-to-br from-accent-soft to-accent p-6 ${className}`}
        aria-hidden
      >
        <span className="text-center text-4xl font-extrabold tracking-tight text-ink/80">{name}</span>
      </div>
    )
  }

  return (
    <img
      src={`/projects/${image}-720.webp`}
      srcSet={`/projects/${image}-720.webp 720w, /projects/${image}-1440.webp 1440w`}
      sizes={sizes}
      alt={`${name} website`}
      loading="lazy"
      decoding="async"
      className={`object-cover object-left-top ${className}`}
    />
  )
}
