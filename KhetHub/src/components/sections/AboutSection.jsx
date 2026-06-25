import { aboutPillars } from '../../data/content'

function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div>
          <div className="section-eyebrow">Who We Are</div>
          <h2>
            Precision farming,
            <br />
            built for Indian soil
          </h2>
          <p className="section-sub" style={{ marginBottom: '2rem' }}>
            KhetHub was founded with one belief: the farmer who feeds Bharat deserves the same data-driven intelligence that powers global agribusinesses. We bridge that gap with affordable, accessible technology.
          </p>
          <a href="#contact" className="btn btn-primary btn-primary--inverse">
            Learn about our mission
          </a>
        </div>
        <div className="pillar-grid">
          {aboutPillars.map((pillar) => (
            <div className="pillar" key={pillar.title}>
              <div className="pillar-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v4M12 19v4M4.2 4.2l2.8 2.8M17 17l2.8 2.8M1 12h4M19 12h4M4.2 19.8l2.8-2.8M17 7l2.8-2.8" />
                </svg>
              </div>
              <h4>{pillar.title}</h4>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
