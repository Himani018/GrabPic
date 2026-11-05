import '../style/footer.css'
export default function Footer() {
  return (
    <footer className="sitefoot">
      <div className="wrap">
        <div className="foot">
          <div>
            <b className="foot-brand">GrabPic</b>
            <p>Find yourself in every moment. Consent-first event photo search for organizers and guests.</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#how">How it works</a>
            <a href="#gallery">Gallery</a>
            <a href="#faq">Questions</a>
          </div>
          <div>
            <h4>For</h4>
            <a href="#organizer">Organizers</a>
            <a href="#guest">Guests</a>
            <a href="#privacy">Privacy</a>
          </div>
          <div>
            <h4>Company</h4>
            <a href="#">Support</a>
            <a href="#">Contact</a>
            <a href="#">Terms</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>Face data is used only for the event it belongs to.</span>
          <span>© 2026 GrabPic</span>
        </div>
      </div>
    </footer>
  )
}
