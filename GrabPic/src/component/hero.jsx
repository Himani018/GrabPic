import '../style/hero.css'
import { useEffect, useRef } from 'react'
import Navbar from './navbar.jsx'
import PhotoRing from './photo-ring.jsx'
import BrowserMock from './browser-mock.jsx'

const DESIGN_W = 1172
const DESIGN_H = 560

export default function Hero() {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)

  // Scale the fixed 1172px design canvas to the viewport (one transform, centred).
  useEffect(() => {
    const fit = () => {
      const stage = stageRef.current
      const canvas = canvasRef.current
      if (!stage || !canvas) return
      if (window.innerWidth <= 700) {
        canvas.style.setProperty('--k', 1)
        return
      }
      const k = Math.min(stage.clientWidth / DESIGN_W, stage.clientHeight / DESIGN_H)
      canvas.style.setProperty('--k', k)
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  return (
    <header className="hero-stage" ref={stageRef}>
      <div className="bg" />
      <div className="canvas" ref={canvasRef}>
        <Navbar />

        <div className="badge">
          <i>
            <svg viewBox="5 1 14 22" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M13.9 1.6 5.5 13.6a.7.7 0 0 0 .6 1.1h4.2l-1 7.7a.7.7 0 0 0 1.25.55l8.3-12.1a.7.7 0 0 0-.6-1.1h-4.2l1-7.7a.7.7 0 0 0-1.25-.55Z"
                fill="rgba(16,112,152,.72)"
                stroke="rgba(190,236,255,.6)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </i>
          <b>Consent-first face search</b>
        </div>

        <h1 className="h1">
          <span className="line l1">Find yourself in every</span>
          <span className="line l2">Moment</span>
        </h1>

        <p className="sub">
          <span className="line"><b>One selfie, every photo of you /</b></span>
          <span className="line">from the event, found in seconds and deleted on your schedule.</span>
        </p>

        <a className="btn cta2" href="#gallery">
          <span>Try a selfie</span>
        </a>

        <PhotoRing />
        <BrowserMock />
      </div>

      <a className="cam" href="#gallery" aria-label="Take a selfie">
        <svg viewBox="0 0 32 32" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 11h5l2.5-3h9L23 11h5v15H4z" />
          <circle cx="16" cy="18.5" r="5" />
        </svg>
      </a>
    </header>
  )
}
