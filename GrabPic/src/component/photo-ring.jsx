import '../style/ring.css'
import { useEffect, useRef } from 'react'
import { photos } from '../data/photos.js'

// 3D carousel: 37 cards on a cylinder, camera at the ring centre.
// Cards fade as they leave the viewport.
const N = 37
const RADIUS = 891
const STEP = 360 / N
const SPEED = 1.9 // degrees per second

const creatives = [
  { type: 'match', label: 'EVENT MATCH', value: '96%' },
  { type: 'consent', title: 'YOUR FACE,', sub: 'YOUR CHOICE' },
  { type: 'event', title: 'Spring Gala', sub: 'DEC · GRAND HALL' },
  { type: 'count', title: 'PHOTOS FOUND', value: '12' },
  { type: 'match', label: 'AFTER PARTY', value: '92%' },
  { type: 'event', title: 'First Dance', sub: 'BALLROOM A' },
  { type: 'consent', title: 'YOUR FACE,', sub: 'YOUR CHOICE' },
  { type: 'count', title: 'MOMENTS SORTED', value: '8' },
  { type: 'match', label: 'CONCERT CROWD', value: '94%' },
]

function Card({ index }) {
  const c = creatives[index % creatives.length]
  const img = photos[index % photos.length]

  if (c.type === 'consent') {
    return (
      <div className="card">
        <div className="card-fill light" />
        <div className="card-photo" style={{ top: 112 }}><img src={img} alt="" /></div>
        <div className="card-text t-big" style={{ top: 30, fontSize: 14, color: '#16171b' }}>{c.title}</div>
        <div className="card-text t-big" style={{ top: 46, fontSize: 14, color: '#2446ff' }}>{c.sub}</div>
      </div>
    )
  }
  if (c.type === 'event') {
    return (
      <div className="card">
        <div className="card-fill navy" />
        <div className="card-photo" style={{ top: 0, height: 140 }}><img src={img} alt="" /></div>
        <div className="card-text t-serif" style={{ top: 152, fontSize: 17, color: '#fff' }}>{c.title}</div>
        <div className="card-text" style={{ top: 180, fontSize: 4.6, letterSpacing: '.14em', color: '#9fb4ff' }}>{c.sub}</div>
      </div>
    )
  }
  if (c.type === 'count') {
    return (
      <div className="card">
        <div className="card-fill white" />
        <div className="card-photo" style={{ top: 0, height: 150 }}><img src={img} alt="" /></div>
        <div className="card-text t-big" style={{ top: 160, fontSize: 36, color: '#16171b' }}>{c.value}</div>
        <div className="card-text" style={{ top: 204, fontSize: 5.4, fontWeight: 700, letterSpacing: '.09em', color: '#16171b' }}>{c.title}</div>
      </div>
    )
  }
  return (
    <div className="card">
      <div className="card-fill dark" />
      <div className="card-photo full"><img src={img} alt="" /></div>
      <div className="card-text t-big" style={{ top: 14, fontSize: 9, color: '#fff', letterSpacing: '.14em' }}>{c.label}</div>
      <div className="card-text t-big" style={{ top: 260, fontSize: 13, color: '#3fe3ff' }}>{c.value}</div>
    </div>
  )
}

export default function PhotoRing() {
  const ringRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let phase = -2
    let last = performance.now()
    let raf

    const place = () => {
      const scale = window.innerWidth <= 700 ? .8 : Math.min(window.innerWidth / 1172, Math.max(window.innerHeight, 640) / 560)
      const edge = Math.atan((window.innerWidth / (2 * scale) + 65) / RADIUS) * 180 / Math.PI
      cardRefs.current.forEach((el, i) => {
        if (!el) return
        const a = (((i * STEP + phase) % 360) + 540) % 360 - 180
        if (Math.abs(a) >= edge) {
          el.style.visibility = 'hidden'
          return
        }
        el.style.visibility = 'visible'
        el.firstElementChild.style.opacity = Math.min(1, (edge - Math.abs(a)) / 6).toFixed(3)
        const r = (a * Math.PI) / 180
        const c = Math.cos(r)
        el.style.transform = `translate3d(${RADIUS * Math.sin(r)}px,0,${RADIUS * (1 - c)}px) rotateY(${-a}deg)`
      })
    }

    const tick = (t) => {
      const dt = Math.min((t - last) / 1000, 0.1)
      last = t
      if (!reduce) phase -= SPEED * dt
      place()
      raf = requestAnimationFrame(tick)
    }

    const onVisibility = () => { last = performance.now() }
    document.addEventListener('visibilitychange', onVisibility)
    place()
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="ring" ref={ringRef}>
      {Array.from({ length: N }, (_, i) => (
        <div key={i} className="card-wrap" ref={(el) => (cardRefs.current[i] = el)}>
          <Card index={i} />
        </div>
      ))}
    </div>
  )
}
