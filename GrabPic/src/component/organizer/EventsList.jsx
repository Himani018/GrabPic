import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export function formatEventDate(value) {
  return new Date(value).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
export function getStatus(closeDate){
  return new Date()> new Date(closeDate) ? "Closed" : "Open" ;
  // new Date() is the current date and time.
  // new Date(closeDate) turns the server's date text into a date you can compare.
}
function EventsList() {
  const [events,setEvents]= useState([]);
  useEffect(()=>{
    const organizerID=sessionStorage.getItem('orgID');
    fetch(`http://localhost:4000/api/events?organizerId=${organizerID}`)
    .then((res)=>res.json())
    .then((data)=>setEvents(data)) //.then takes a value from its above step so The first .then receives the response object, and returns res.json(), which is the parsed list.
     // The second .then receives that parsed list. Its parameter is named data.
  },[]);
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
        {events.map((event) => {
          const status = getStatus(event.closeDate);
        return(
          <Link className='EventCard' key={event._id} to={`/organizer/event/${event._id}`}>
            <div className='EventCover' />
            <div className='EventInfo'>
              <div className='EventTitle'>
                <h2>{event.name}</h2>
                <span className={status === 'Closed' ? 'EventBadge Closed' : 'EventBadge'}>{status}</span>
              </div>
              <p>{formatEventDate(event.eventDate)} · {status === 'Closed' ? 'Closed' : 'Closes'} {formatEventDate(event.closeDate)}</p>
            </div>
          </Link>
        );
})}
      </div>
    </main>
  )
}

export default EventsList;
