export function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__brand">
          <span className="nav__logo" aria-hidden>⚡️</span>
          FlashCut
        </a>
        <nav className="nav__links">
          <a href="#features">Features</a>
          <a href="#how">How it works</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#waitlist" className="btn btn--small">
          Get early access
        </a>
      </div>
    </header>
  )
}
