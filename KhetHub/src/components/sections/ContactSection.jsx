import { contactDetails } from '../../data/content'

function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-inner">
          <div className="contact-info">
            <div className="section-eyebrow">Contact Us</div>
            <h2>
              Let's grow
              <br />
              together
            </h2>
            <p>Whether you're a farmer, agri-business, researcher, or potential partner — we want to hear from you.</p>
            <div className="contact-details">
              {contactDetails.map((detail) => (
                <div className="contact-row" key={detail.label}>
                  <div className="contact-row-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="contact-row-text">{detail.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="form-card">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" placeholder="Ramesh Verma" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="text" placeholder="+91 8218076848" />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="role">I am a...</label>
              <select id="role">
                <option>Farmer</option>
                <option>Agri-business</option>
                <option>Researcher</option>
                <option>Investor / Partner</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Tell us about your farm, business, or question..." />
            </div>
            <button type="button" className="form-submit">Send Message →</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
