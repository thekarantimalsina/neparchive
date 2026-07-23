import './Navbar.css'

const links = [
  { label: 'Map', href: '#map' },
  { label: 'Trails', href: '#trails' },
  { label: 'Heritage sites', href: '#heritage' },
  { label: 'Journal', href: '#journal' },
]

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="Nepal Heritage Vault, home">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path d="M11 3 17.5 17H4.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M11 3v14" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="11" cy="3" r="1.3" fill="var(--color-marigold)" />
      </svg>
      <span>
        Nepal Heritage <em>Vault</em>
      </span>
    </a>
  )
}

export default function Navbar() {
  return (
    <header className="navbar">
      <Wordmark />

      <nav className="navbar__links" aria-label="Primary">
        <ul>
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar__actions">
        <a className="navbar__signin" href="#signin">
          Sign in
        </a>
        <a className="navbar__cta" href="#map">
          Open the map
        </a>
      </div>
    </header>
  )
}
