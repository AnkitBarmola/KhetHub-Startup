import { impactStats } from '../../data/content'

function ImpactSection() {
  return (
    <section className="impact">
      <div className="container">
        <div className="impact-grid">
          {impactStats.map((stat) => (
            <div className="impact-item" key={stat.label}>
              <div className="impact-num">{stat.value}</div>
              <div className="impact-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
