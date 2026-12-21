import { Link } from 'react-router-dom'
import { getEvents, formatDate } from '../../data/events'

function EventsList() {
  return (
    <main className='EventsPage'>
      <div className='EventsHeading'>
        <div>
          <p className='TopLine'>MY EVENTS</p>
          <h1>Your events</h1>
        </div>
        <Link className='EventButton' to='/organizer/create'>Create event</Link>
      </div>
      <div className='EventsGrid'>
        {getEvents().map((event) => (
          <Link className='EventCard' key={event.id} to={`/organizer/event/${event.id}`}>
            <div className='EventCover' />
            <div className='EventInfo'>
              <div className='EventTitle'>
                <h2>{event.name}</h2>
                <span className={event.status === 'Closed' ? 'EventBadge Closed' : 'EventBadge'}>{event.status}</span>
              </div>
              <p>{formatDate(event.eventDate)} · {event.status === 'Closed' ? 'Closed' : 'Closes'} {formatDate(event.albumEndDate)}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}

export default EventsList
