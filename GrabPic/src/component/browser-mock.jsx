import '../style/browser.css'
import { photos } from '../data/photos.js'

// Guest results page shown as a browser window in front of the photo ring.
export default function BrowserMock() {
  return (
    <div className="browser">
      <div className="bar">
        <div className="dots">
          <i style={{ background: '#ee5c62' }} />
          <i style={{ background: '#f6b719' }} />
          <i style={{ background: '#12c02f' }} />
        </div>
        <div className="omni"><span>grabpic.app/e/spring-gala-2026</span></div>
      </div>

      <div className="page">
        <div className="ann"><span>Your face data is deleted after 30 days</span></div>
        <div className="shoplogo">
          <em>GRABPIC</em>
          <i>SPRING GALA</i>
        </div>

        <div className="pagebody">
          <div className="pghero">
            <img alt="" src={photos[7]} />
            <div className="scrim" />
            <div className="copy">
              <u>Matches found</u>
              <em>Your moments,<br />all in one place.</em>
              <i>SEE MY PHOTOS</i>
            </div>
          </div>

          <div className="pgsec">
            <b>Your photos</b>
            <u>see all 12</u>
          </div>

          <div className="pggrid">
            <div className="pgcard">
              <div className="ph2"><img alt="" src={photos[0]} /><span className="tag">96%</span></div>
              <b>Stage lights</b><i>Grand Hall</i>
            </div>
            <div className="pgcard">
              <div className="ph2"><img alt="" src={photos[1]} /><span className="tag">94%</span></div>
              <b>Group photo</b><i>Entrance</i>
            </div>
            <div className="pgcard">
              <div className="ph2"><img alt="" src={photos[4]} /><span className="tag">92%</span></div>
              <b>After party</b><i>Rooftop</i>
            </div>
            <div className="pgcard">
              <div className="ph2"><img alt="" src={photos[5]} /><span className="tag">90%</span></div>
              <b>First dance</b><i>Ballroom A</i>
            </div>
          </div>

          <div className="pgstrip">
            <span>Download all as ZIP</span>
            <span>Consent on file</span>
            <span>Delete anytime</span>
            <span>No account needed</span>
          </div>
        </div>
      </div>
    </div>
  )
}
