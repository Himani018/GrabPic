import React, { useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { QRCodeCanvas } from 'qrcode.react'
import { getEvents, formatDate } from '../../data/events'
function EventCreated() {
  const { eventId } = useParams()
  const event = getEvents().find((item) => item.id === eventId)
  const qrRef = useRef(null)
  const [copied, setCopied] = useState(false)

  const shareLink = `${window.location.origin}/e/${eventId}`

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

  if (!event) return <div className='OrgPage'><p>Event not found.</p></div>

  return (
    <div className='OrgPage'>
      <div className='OrgSignIn'>
        <p className='TopLine'>{event.status} event</p>
        <h1>{event.name}</h1>
        <p className='GreyText'>{formatDate(event.eventDate)} · Album {event.status === 'Closed' ? 'closed' : 'closes'} {formatDate(event.albumEndDate)}</p>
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
