const opensNewTab = /^https?:|\.pdf$/

/** Anchor that opens other sites and PDFs in a new tab. */
export default function SmartLink({ href, children, ...props }) {
  const target = opensNewTab.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : null

  return (
    <a href={href} {...target} {...props}>
      {children}
    </a>
  )
}
