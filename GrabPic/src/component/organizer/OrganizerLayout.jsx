import { Outlet } from 'react-router-dom'
import OrganizerNav from './OrganizerNav'
import '../../style/Organizer.css'

function OrganizerLayout() {
  return (
    <div className='OrganizerLayout'>
      <OrganizerNav />
      <Outlet />
    </div>
  )
}

export default OrganizerLayout
