import { heroStats } from '../../data/content'

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            AgriTech · AI · IoT · Smart Farming
          </div>
          <h1>
            Smart Agriculture
            <br />
            for <em>Bharat's</em>
            <br />
            Future
          </h1>
          <p className="hero-sub">
            KhetHub connects farmers, agri-businesses, and researchers through AI-powered tools, real-time IoT monitoring, and actionable crop intelligence — all in one platform.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get Started
            </a>
            <a href="#features" className="btn btn-secondary">
              Explore Features
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <span className="stat-num">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-pill">
            <span className="pill-dot" />
            Live sensor data
          </div>
          <div className="hero-card">
            <div className="hero-card-header">
              <span className="hero-card-title">Farm Dashboard — Khet #04, Roorkee</span>
              <div className="hero-card-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
            <div className="hero-card-body">
              <div className="sensor-grid">
                {[
                  { value: '72%', label: 'Soil Moisture', width: '72%', color: 'var(--green-bright)' },
                  { value: '28°C', label: 'Temperature', width: '56%', color: 'var(--amber)' },
                  { value: '6.8 pH', label: 'Soil pH', width: '68%', color: 'var(--green-bright)' },
                  { value: 'N48 P22', label: 'NPK Levels', width: '48%', color: 'var(--green-bright)' },
                ].map((sensor) => (
                  <div className="sensor-card" key={sensor.label}>
                    <div className="sensor-icon">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="sensor-val">{sensor.value}</div>
                    <div className="sensor-lbl">{sensor.label}</div>
                    <div className="sensor-bar">
                      <div className="sensor-bar-fill" style={{ width: sensor.width, background: sensor.color }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="alert-row">
                <span className="alert-dot" />
                <span className="alert-text">AI Advisory: Irrigation recommended in next 6 hours. Wheat — field 2B.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
