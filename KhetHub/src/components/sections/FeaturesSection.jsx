import { features } from '../../data/content'

function FeatureVisual({ variant }) {
  if (variant === 'prices') {
    return (
      <div className="feature-visual">
        <div className="mini-row"><span className="mini-crop">🌾 Wheat (Grade A)</span><span className="mini-price">₹2,260/qtl</span><span className="mini-change">+3.2%</span></div>
        <div className="mini-row"><span className="mini-crop">🌽 Maize</span><span className="mini-price">₹1,890/qtl</span><span className="mini-change down">−1.1%</span></div>
        <div className="mini-row"><span className="mini-crop">🫘 Soybean</span><span className="mini-price">₹4,450/qtl</span><span className="mini-change">+0.8%</span></div>
        <div className="mini-row"><span className="mini-crop">🍚 Paddy (Fine)</span><span className="mini-price">₹2,183/qtl</span><span className="mini-change">+1.4%</span></div>
      </div>
    )
  }

  if (variant === 'chat') {
    return (
      <div className="feature-visual">
        <div className="chat-wrap">
          <div className="chat-bubble user">Meri gehu ki patti peeli ho rahi hai — kya problem ho sakti hai?</div>
          <div className="chat-bubble bot">Ye yellow rust ke symptoms lag rahe hain. Propiconazole 25% EC — 1ml/litre paani mein ghol ke spray karein.</div>
        </div>
      </div>
    )
  }

  return (
    <div className="feature-visual">
      <div className="weekly-bars" aria-label="Weekly meter reading">
        {[82, 65, 72, 88, 58, 45, 70].map((height, index) => (
          <div className="weekly-bar" key={index}>
            <div className="weekly-bar-fill" style={{ height: `${height}%` }} />
            <span>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span>
          </div>
        ))}
      </div>
      <div className="feature-note">Weekly soil moisture % — Field 2B</div>
    </div>
  )
}

function FeaturesSection() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-eyebrow">Key Features</div>
        <h2>
          The tools that make
          <br />
          the <em>difference</em>
        </h2>
        <div className="features-list">
          {features.map((feature) => (
            <div className={`feature-row ${feature.reverse ? 'reverse' : ''}`} key={feature.title}>
              <div>
                <span className="feature-label">{feature.label}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <FeatureVisual variant={feature.variant} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
