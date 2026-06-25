import Logo from '../common/Logo'
import { navLinks } from '../../data/content'

function Header() {
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Logo />
        <nav className="nav-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta">
            Get Started
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
