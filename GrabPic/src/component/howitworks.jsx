import '../style/howitworks.css';
import '../style/btn.css';
import { organizerSteps, guestSteps } from '../data/content.js';
import { Link } from 'react-router-dom';

function FlowCard({ id, title, text, steps, cta, to }) {
  return (
    <div className="flowcard" id={id}>
      <h3>{title}</h3>
      <p>{text}</p>
      <ol className="steps2">
        {steps.map(([head, body], i) => (
          <li key={head}>
            <span className="n">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <b>{head}</b>
              <span>{body}</span>
            </div>
          </li>
        ))}
      </ol>
      <Link className="btn lg" to={to}>
        <span>{cta}</span>
      </Link>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div className="wrap">
        <div className="sechead">
          <div>
            <div className="kick2">How it works</div>
            <h2>Two short paths, one shared link.</h2>
          </div>
          <p>Organizers prepare the album once. Guests scan a QR code or open a link and find themselves in under a minute.</p>
        </div>
        <div className="flows">
          <FlowCard
            id="organizer"
            title="For organizers"
            text="Create an album, share it, and let the photos process in the background."
            steps={organizerSteps}
            cta="Create an event"
            to="/organizer"
          />
          <FlowCard
            id="guest"
            title="For guests"
            text="No account, no install. Just a selfie and a few taps."
            steps={guestSteps}
            cta="Try a selfie"
            to="/guest"
          />
        </div>
      </div>
    </section>
  )
}
