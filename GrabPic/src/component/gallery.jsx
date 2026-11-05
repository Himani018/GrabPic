import '../style/gallery.css'
import { useState } from 'react'
import { photos } from '../data/photos.js'
import { filters } from '../data/content.js'

// Each tile: photo, confidence score, and whether it is a highlighted match
const tiles = [
  { src: photos[0], score: '96%', hit: true },
  { src: photos[1], score: null, hit: false },
  { src: photos[2], score: '92%', hit: true },
  { src: photos[3], score: null, hit: false },
  { src: photos[4], score: '94%', hit: true },
  { src: photos[5], score: null, hit: false },
]

export default function Gallery() {
  const [active, setActive] = useState(filters[0])

  return (
    <section className="gallery-section" id="gallery">
      <div className="wrap">
        <div className="sechead">
          <div>
            <div className="kick2">Your gallery</div>
            <h2>Every moment, sorted.</h2>
          </div>
          <p>Filter by the moments you were at. Matches are highlighted with their confidence score.</p>
        </div>

        <div className="chipsrow">
          {filters.map((f) => (
            <button key={f} className={`chip2 ${active === f ? 'on' : ''}`} onClick={() => setActive(f)}>
              {f}
            </button>
          ))}
        </div>

        <div className="gal">
          {tiles.map((t, i) => (
            <figure key={i} className={`tile2 ${t.hit ? 'hit' : ''}`}>
              <img src={t.src} alt="" />
              {t.score && <span className="pct">{t.score}</span>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
