// Small, line-weight icon set used across the hero page.
// Kept as plain inline SVG (no icon font/library) so stroke weight
// and corner radius stay consistent with the rest of the type system.

export function SearchIcon(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <circle cx="8" cy="8" r="5.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12.2 12.2L16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function PinIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <path
        d="M8 15c3-3.2 5-6 5-8.5A5 5 0 0 0 3 6.5C3 9 5 11.8 8 15Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="6.4" r="1.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <path d="M2 8h11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowDownIcon(props) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" {...props}>
      <path d="M7 2v9.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M3 8l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
