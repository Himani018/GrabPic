import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function OrganizerNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const name = sessionStorage.getItem('organizerName') || 'Himani'

  return (
    <header className='OrgNav'>
      <nav className='OrgNavInner' aria-label='Organizer navigation'>
        <Link className='OrgBrand' to='/organizer/events' onClick={closeMenu}>
          <span className='OrgMark' /> GRABPIC
        </Link>
        <button className='OrgMenuButton' type='button' aria-label='Toggle menu' aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <div className={'OrgNavLinks' + (menuOpen ? ' MenuOpen' : '')}>
          <div className='OrgNavPages'>
            <NavLink to='/organizer/events' onClick={closeMenu}>My events</NavLink>
            <NavLink to='/organizer/create' onClick={closeMenu}>Create event</NavLink>
          </div>
          <div className='OrgAccount'>
            <span>{name}</span>
            <Link to='/organizer/sign-in' onClick={closeMenu}>Sign out</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default OrganizerNav
