import { Routes, Route } from 'react-router-dom';
import Hero from './component/hero.jsx'
import Stats from './component/stats.jsx'
import HowItWorks from './component/howitworks.jsx'
import Gallery from './component/gallery.jsx'
import Privacy from './component/privacy.jsx'
import Faq from './component/faq.jsx'
import FinalCta from './component/finalcta.jsx'
import Footer from './component/footer.jsx'
import './style/App.css'
import OrganizerFlow from './component/organizer/OrganizerFlow.jsx';
function Landing() {
  return (
    <>
      <Hero />
      <main className="site">
        <Stats />
        <HowItWorks />
        <Gallery />
        <Privacy />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
export default function App(){
  return(
       <>
          <Routes>
             <Route path="/" element={<Landing/>} />
             <Route path="/organizer/*" element={<OrganizerFlow />} />
          </Routes>
       </>

  );
}
