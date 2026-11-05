import '../style/stats.css'
import { stats } from '../data/content.js'

export default function Stats() {
  return (
    <section className="stats-section" id="stats">
      <div className="wrap">
        <div className="stats3">
          {stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
