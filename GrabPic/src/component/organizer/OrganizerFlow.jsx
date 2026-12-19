import { Routes, Route, Navigate } from 'react-router-dom'
// import the screens you build
import CreateEventForm from './CreateEventForm'
import EventCreated from './EventCreated'
import PhotoUploader from './PhotoUploader'
import SignInPage from './SignInPage'
export default function OrganizerFlow() {
  return (
    <Routes>
      <Route path="sign-in" element={<SignInPage />} />
      <Route path="create" element={<CreateEventForm />} />
      <Route path="event/:eventId" element={<EventCreated />} />
      <Route index element={<Navigate to="sign-in" replace />} />
    </Routes>
  )
}