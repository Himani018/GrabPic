import '../style/nav.css'
import '../style/btn.css'
export default function Navbar() {
  return (
    <nav className="nav" aria-label="Main">
      <svg className="mark" viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="sw" x1="8" y1="8" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8ef4ff" />
            <stop offset=".5" stopColor="#35d8ff" />
            <stop offset="1" stopColor="#0a86d8" />
          </linearGradient>
          <linearGradient id="sw2" x1="40" y1="10" x2="10" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#a6f7ff" />
            <stop offset="1" stopColor="#0f9ae0" stopOpacity=".25" />
          </linearGradient>
        </defs>
        <g transform="rotate(-32 24 24)">
          <ellipse cx="24" cy="24" rx="18.5" ry="9.6" fill="none" stroke="url(#sw2)" strokeWidth="3.1" strokeLinecap="round" strokeDasharray="58 30" strokeDashoffset="14" />
          <circle cx="41.4" cy="20.6" r="3.1" fill="#bff6ff" />
        </g>
        <circle cx="24" cy="24" r="6.6" fill="url(#sw)" />
        <circle cx="24" cy="24" r="2.6" fill="#fff" />
      </svg>

      <div className="wm">
        <span className="kick">PHOTO SEARCH</span>
        <span className="name">GRABPIC</span>
      </div>

      <div className="links">
        <a href="#how">How it works</a>
        <a href="#organizer">Organizers</a>
        <a href="#guest">Guests</a>
        <a href="#privacy">Privacy</a>
        <a href="#faq">Support</a>
      </div>

      <a className="btn" href="#gallery">
        <span>Find my photos</span>
      </a>
    </nav>
  )
}
