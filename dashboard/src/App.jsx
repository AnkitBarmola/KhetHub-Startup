import { useState } from 'react'

const stats = [
  { label: 'Farm health', value: '92%', change: '+6% this week', accent: 'green' },
  { label: 'Soil moisture', value: '68%', change: 'Optimal range', accent: 'teal' },
  { label: 'Water saved', value: '1.4K L', change: 'Since last month', accent: 'blue' },
  { label: 'Yield forecast', value: '84%', change: 'On track', accent: 'gold' }
]

const trendPoints = [36, 48, 54, 61, 72, 68, 79]
const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const fieldStatus = [
  { name: 'Tomato Plot A', status: 'Thriving', progress: 86, note: 'Balanced nutrients and strong canopy growth.' },
  { name: 'Wheat Field B', status: 'Needs attention', progress: 62, note: 'Adjust irrigation timing this afternoon.' },
  { name: 'Corn Section C', status: 'Stable', progress: 78, note: 'Humidity remains within ideal range.' }
]

const alerts = [
  { title: 'Pest risk rising', time: '20 min ago', tone: 'warn' },
  { title: 'Drip irrigation completed', time: '1 hr ago', tone: 'ok' },
  { title: 'Soil sensor needs review', time: '2 hrs ago', tone: 'alert' }
]

const tasks = [
  { title: 'Inspect greenhouse vents', time: '11:00 AM' },
  { title: 'Apply compost to plot B', time: '02:30 PM' },
  { title: 'Review rainfall forecast', time: '05:00 PM' }
]

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const chartPath = trendPoints.map((value, index) => `${index === 0 ? 'M' : 'L'} ${20 + index * 52} ${160 - value * 1.2}`).join(' ')

  return (
    <div className={`dashboard-shell ${darkMode ? 'dark' : ''}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">🌱</div>
          <div>
            <h2>KhetHub</h2>
            <p>Smart farm command center</p>
          </div>
        </div>

        <nav>
          <a className="active" href="#">Overview</a>
          <a href="#">Weather</a>
          <a href="#">Crop health</a>
          <a href="#">Alerts</a>
        </nav>

        <div className="sidebar-card">
          <p>Field sync</p>
          <strong>98% uptime</strong>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Precision agriculture</p>
            <h1>Smart Agriculture Dashboard</h1>
          </div>
          <div className="topbar-actions">
            <button className="ghost-btn" onClick={() => setDarkMode((value) => !value)}>
              {darkMode ? '☀️ Light mode' : '🌙 Dark mode'}
            </button>
            <button className="ghost-btn">View sensors</button>
            <button className="primary-btn">+ Schedule irrigation</button>
          </div>
        </header>

        <section className="hero-card">
          <div className="hero-copy">
            <p className="eyebrow">Today’s outlook</p>
            <h2>Healthy growth with efficient irrigation demand.</h2>
            <p>Soil conditions are stable, crop health is rising, and your team has the insights needed to act quickly.</p>
            <div className="hero-actions">
              <button className="primary-btn">Generate report</button>
              <button className="ghost-btn light">Share insights</button>
            </div>
          </div>

          <div className="hero-side">
            <div className="hero-pill">Sunny • 31°C</div>
            <div className="hero-metrics">
              <div>
                <strong>68%</strong>
                <span>Humidity</span>
              </div>
              <div>
                <strong>12 mm</strong>
                <span>Rain chance</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => (
            <article key={stat.label} className={`card stat-card ${stat.accent}`}>
              <p>{stat.label}</p>
              <strong>{stat.value}</strong>
              <span>{stat.change}</span>
            </article>
          ))}
        </section>

        <section className="main-grid">
          <article className="card chart-card">
            <div className="card-header">
              <div>
                <p className="eyebrow">Live data</p>
                <h3>Soil moisture trend</h3>
              </div>
              <span>Last 7 days</span>
            </div>
            <svg viewBox="0 0 360 180" className="line-chart" aria-label="Soil moisture trend chart">
              <path d="M 20 150 L 20 150" className="grid-line" />
              <path d="M 20 30 L 20 150 L 340 150" className="grid-line" />
              <path d={chartPath} className="chart-line" />
              {trendPoints.map((value, index) => (
                <circle key={`${labels[index]}-${value}`} cx={20 + index * 52} cy={160 - value * 1.2} r="5" className="chart-point" />
              ))}
            </svg>
            <div className="chart-labels">
              {labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </article>

          <article className="card sensor-card">
            <div className="card-header">
              <div>
                <p className="eyebrow">Field conditions</p>
                <h3>Weather snapshot</h3>
              </div>
            </div>
            <div className="weather-grid">
              <div>
                <strong>31°C</strong>
                <span>Temperature</span>
              </div>
              <div>
                <strong>68%</strong>
                <span>Humidity</span>
              </div>
              <div>
                <strong>8 km/h</strong>
                <span>Wind</span>
              </div>
              <div>
                <strong>Good</strong>
                <span>Air quality</span>
              </div>
            </div>
          </article>
        </section>

        <section className="bottom-grid">
          <article className="card">
            <div className="card-header">
              <div>
                <p className="eyebrow">Crop health</p>
                <h3>Field performance</h3>
              </div>
            </div>
            <ul className="field-list">
              {fieldStatus.map((field) => (
                <li key={field.name}>
                  <div className="field-top">
                    <strong>{field.name}</strong>
                    <span>{field.status}</span>
                  </div>
                  <div className="meter">
                    <span style={{ width: `${field.progress}%` }} />
                  </div>
                  <p>{field.note}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <div className="card-header">
              <div>
                <p className="eyebrow">Alerts</p>
                <h3>Recent activity</h3>
              </div>
            </div>
            <ul className="alert-list">
              {alerts.map((alert) => (
                <li key={alert.title}>
                  <div className={`dot ${alert.tone}`} />
                  <div>
                    <strong>{alert.title}</strong>
                    <span>{alert.time}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="task-panel">
              <h4>Today’s tasks</h4>
              <ul>
                {tasks.map((task) => (
                  <li key={task.title}>
                    <strong>{task.title}</strong>
                    <span>{task.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
