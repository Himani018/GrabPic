import '../style/privacy.css'
import { privacyPoints } from '../data/content.js'

export default function Privacy() {
  return (
    <section className="privacy-section" id="privacy">
      <div className="wrap">
        <div className="sechead">
          <div>
            <div className="kick2">Privacy by design</div>
            <h2>Your face is yours.</h2>
          </div>
          <p>Consent comes first, and guests control their own data from start to finish.</p>
        </div>
        <div className="priv">
          {privacyPoints.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
