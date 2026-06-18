type FooterData = {
  tagline?: string | null
  links?: { label: string; href: string }[] | null
  socials?: { label: string; href: string }[] | null
  copyright?: string | null
}

export function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <a href="#top" className="nav__brand nav__brand--footer">
            <span className="nav__logo" aria-hidden>⚡️</span>
            FlashCut
          </a>
          <p className="footer__tagline">{data.tagline}</p>
        </div>
        <nav className="footer__col">
          <h4>Explore</h4>
          {(data.links || []).map((l) => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <nav className="footer__col">
          <h4>Follow</h4>
          {(data.socials || []).map((s) => (
            <a key={s.label} href={s.href}>{s.label}</a>
          ))}
        </nav>
      </div>
      <p className="footer__copy">{data.copyright}</p>
    </footer>
  )
}
