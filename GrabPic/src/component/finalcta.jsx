import '../style/finalcta.css'
import '../style/btn.css'
export default function FinalCta() {
  return (
    <section className="final-section">
      <div className="wrap">
        <div className="kick2">Ready when you are</div>
        <h2>Give every guest their own album.</h2>
        <p className="lead">
          Create an event in minutes, share one link, and let guests find themselves without scrolling through thousands of photos.
        </p>
        <div className="row">
          <a className="btn lg" href="#"><span>Create an event</span></a>
          <a className="btn lg ghost" href="#"><span>See a sample album</span></a>
        </div>
      </div>
    </section>
  )
}
