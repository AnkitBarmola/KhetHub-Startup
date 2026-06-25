import { steps } from '../../data/content'

function HowSection() {
  return (
    <section className="how">
      <div className="container">
        <div className="section-center">
          <div className="section-eyebrow">How It Works</div>
          <h2>
            From field to
            <br />
            informed decision
          </h2>
        </div>
        <div className="how-steps">
          {steps.map((step, index) => (
            <div className="step" key={step.title}>
              <div className={`step-num ${index === 0 ? 'active' : ''}`}>{index + 1}</div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowSection
