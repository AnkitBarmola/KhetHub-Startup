import { testimonials } from '../../data/content'

function TestimonialsSection() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-eyebrow">What They Say</div>
        <h2>
          Trusted by farmers,
          <br />
          agri-businesses & researchers
        </h2>
        <div className="testi-grid">
          {testimonials.map((testimonial) => (
            <div className="testi-card" key={testimonial.name}>
              <p className="testi-text">{testimonial.quote}</p>
              <div className="testi-person">
                <div className="testi-avatar">{testimonial.name.split(' ').map((word) => word[0]).join('').slice(0, 2)}</div>
                <div>
                  <div className="testi-name">{testimonial.name}</div>
                  <div className="testi-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
