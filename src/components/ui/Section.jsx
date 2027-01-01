const tones = {
  light: '',
  surface: 'rounded-4xl bg-surface lg:rounded-[3rem]',
  dark: 'rounded-4xl bg-waves text-white lg:rounded-[3rem]',
}

export default function Section({ id, tone = 'light', children }) {
  return (
    <section id={id} data-tone={tone} className={tones[tone]}>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-24">{children}</div>
    </section>
  )
}
