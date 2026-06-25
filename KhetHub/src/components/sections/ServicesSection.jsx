import { services } from '../../data/content'

function ServicesSection() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-head">
          <div>
            <div className="section-eyebrow">Our Solutions</div>
            <h2>
              Everything a modern
              <br />
              farm needs
            </h2>
          </div>
          <a href="#contact" className="btn btn-secondary">
            View all solutions
          </a>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              <div className="service-num">{service.number}</div>
              <div className="service-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a3 3 0 00-3 3v4a3 3 0 006 0V5a3 3 0 00-3-3z" />
                  <path d="M19 10a7 7 0 01-14 0" />
                  <path d="M12 17v5M8 21h8" />
                </svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-tag">{service.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
