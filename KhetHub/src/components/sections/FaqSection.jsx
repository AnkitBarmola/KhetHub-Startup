import { faqs } from '../../data/content'

function FaqSection() {
  return (
    <section className="faq">
      <div className="container">
        <div className="faq-grid">
          <div>
            <div className="section-eyebrow">Common Questions</div>
            <h2>Everything you need to know</h2>
            <p className="faq-support">
              Can't find your answer? Write to us at <span>support@khethub.in</span>
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <div className="faq-item" key={faq.question}>
                <div className="faq-q">
                  {faq.question}
                  <div className="faq-arrow">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2 4l4 4 4-4" />
                    </svg>
                  </div>
                </div>
                <div className="faq-a">{faq.answer}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FaqSection
