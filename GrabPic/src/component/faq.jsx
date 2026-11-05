import '../style/faq.css'
import { faqs } from '../data/content.js'

export default function Faq() {
  return (
    <section className="faq-section" id="faq">
      <div className="wrap">
        <div className="sechead">
          <div>
            <div className="kick2">Questions</div>
            <h2>Good to know.</h2>
          </div>
        </div>
        <div className="faq">
          {faqs.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
