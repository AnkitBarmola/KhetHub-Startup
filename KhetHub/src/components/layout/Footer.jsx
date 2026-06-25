import Logo from '../common/Logo'
import { footerColumns } from '../../data/content'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Smart Agriculture for Bharat's future. AI, IoT, and market intelligence for every farmer.</p>
        </div>
        {footerColumns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h5>{column.title}</h5>
            {column.links.map((link) => (
              <a key={link} href="#">
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 KhetHub. All rights reserved. Made with ❤️ for Indian farmers.</span>
        <span className="footer-copy">Roorkee, Uttarakhand, India</span>
      </div>
    </footer>
  )
}

export default Footer
