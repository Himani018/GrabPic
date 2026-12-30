import React, { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'
import { getStatus, formatEventDate } from './EventsList'

function EventCreated() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const qrRef = useRef(null);
  const { eventId } = useParams();
  const [data, setData] = useState(null);
  useEffect(() => {
    setData(null);
    setError('');
    fetch(`http://localhost:4000/api/events/${eventId}`)
      .then((res) => {

        if (!res.ok) {
          return res.json().then((body) => {
            setError(body.err || 'Event not found.')
            return null
          });
        }
        return res.json()
      })
      .then((data) => {
        if (data) setData(data);
      })
      .catch(() => setError('Could not load the event.'))

  }, [eventId]);

  // const event = getEvents().find((item) => item.id === eventId)


  const shareLink = `${window.location.origin}/e/${eventId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleDownloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (!canvas) return

    const link = document.createElement('a')
    link.href = canvas.toDataURL('image/png')
    link.download = `grabpic-${eventId}.png`
    link.click()
  }
   if (error) {
    return (
      <div className='OrgPage'>
        <div className='OrgSignIn'>
          <p className='OrgError'>{error}</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className='OrgPage'>
        <div className='OrgSignIn'>
          <p className='GreyText'>Loading...</p>
        </div>
      </div>
    )
  }
    const status = getStatus(data.closeDate);

  return (
    <div className='OrgPage'>
      <div className='OrgSignIn'>
        <p className='TopLine'>{status} event</p>
        <h1>{data.name}</h1>
        <p className='GreyText'>{formatEventDate(data.eventDate)} · Album {status === 'Closed' ? 'closed' : 'closes'} {formatEventDate(data.closeDate)}</p>
        <form className='forms' >
          <label htmlFor="link">Share Link </label>
          <input id="link" name="link" type="text" value={shareLink} readOnly required />

          <div ref={qrRef} style={{ background: '#fff', padding: 14, borderRadius: 14, width: 'fit-content', alignSelf: 'center' }}>
            <QRCodeCanvas value={shareLink} size={180} />
          </div>

          <div className='DateRow'>
            <div className='DateField'>
              <button type="button" onClick={handleCopy}>
                {copied ? 'Copied!' : 'Copy link'}
              </button>
            </div>

            <div className='DateField'>
              <button type="button" onClick={handleDownloadQR}>
                Download QR
              </button>
            </div>
          </div>


        </form>
      </div>
    </div>
  )

}
export default EventCreated
