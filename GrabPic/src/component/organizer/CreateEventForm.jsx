
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../style/Organizer.css';

const MAX_ZIP_SIZE = 500 * 1024 * 1024 // 500 MB
const IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.heic', '.heif']

function isImage(file) {
  const name = file.name.toLowerCase()
  return file.type.startsWith('image/') || IMAGE_EXT.some((ext) => name.endsWith(ext))
}


function isZip(file) {
  return file.type === 'application/zip' || file.name.toLowerCase().endsWith('.zip')
}

function CreateEventForm() {
  const navigate = useNavigate();
  const [error, seterror] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    seterror('');

    const formData = new FormData(e.currentTarget)
    const startDate = formData.get('Sdate')
    const endDate = formData.get('Edate')
    const name = formData.get('Ename')
    const files = formData.getAll('photos').filter((f) => f.size > 0)

    if (endDate < startDate) {
      seterror('The album must close on or after the event date.')
      return
    }

    if (files.length === 0) {
      seterror('Choose at least one photo or a ZIP file.')
      return
    }
    const badFile = files.find((file) => !isImage(file) && !isZip(file))
    if (badFile) {
      seterror(`"${badFile.name}" is not a photo or ZIP file.`)
      return
    }

    const bigZip = files.find((file) => isZip(file) && file.size > MAX_ZIP_SIZE)
    if (bigZip) {
      seterror(`"${bigZip.name}" is larger than 500 MB.`)
      return
    }
    const res = await fetch('http://localhost:4000/api/events', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({organizerId:sessionStorage.getItem('orgID'),name,eventDate: startDate,closeDate: endDate})
    });
    const data = await res.json();
    if (res.ok) {
      // sessionStorage.setItem('createdEvents', JSON.stringify(createdEvents))
      navigate(`/organizer/event/${data._id}`);

    }
    else{
      seterror(data.err);
    }
    // const createdEvents = getEvents().slice(0, -events.length)
    // createdEvents.unshift({ id: sessionStorage.getItem('eventID'), name: name, eventDate: startDate, albumEndDate: endDate, status: 'Open' });


  }

  return (
    <div className='OrgPage'>
      <div className='OrgSignIn'>
        <p className='TopLine'> NEW EVENT </p>
        <h1>Create an event</h1>
        <p className='GreyText'>Upload your photos and set when the album closes.</p>
        <form className='forms' onSubmit={handleSubmit} >
          <label htmlFor="Ename">Event name</label>
          <input id="Ename" name="Ename" type="text" placeholder='Enter Event name' required />

          <div className='DateRow'>
            <div className='DateField'>
              <label htmlFor="Sdate">Event date</label>
              <input id="Sdate" name="Sdate" type="date" placeholder='Enter start date' required />
            </div>

            <div className='DateField'>
              <label htmlFor="Edate">Album closes</label>
              <input id="Edate" name="Edate" type="date" placeholder='Enter the closing date' required />
            </div>
          </div>

          <label htmlFor="photos">Photos or ZIP file</label>
          <input id="photos" name="photos" type="file" accept="image/*,.zip,application/zip" multiple />
          {error && <p className='OrgError'>{error}</p>}
          <button>Create Event</button>

        </form>
      </div>
    </div>
  )
}

export default CreateEventForm
