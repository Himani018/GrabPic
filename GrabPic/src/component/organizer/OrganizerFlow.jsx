import { Routes, Route, Navigate } from 'react-router-dom'
// import the screens you build
import CreateEventForm from './CreateEventForm'
import EventCreated from './EventCreated'
import SignInPage from './SignInPage'
import OrganizerLayout from './OrganizerLayout'
import EventsList from './EventsList'
export default function OrganizerFlow() {
  return (
    <Routes>
      <Route path="sign-in" element={<SignInPage />} />
      <Route element={<OrganizerLayout />}>
        <Route path="events" element={<EventsList />} />
        <Route path="create" element={<CreateEventForm />} />
        <Route path="event/:eventId" element={<EventCreated />} />
      </Route>
      <Route index element={<Navigate to="sign-in" replace />} />
    </Routes>
  )
}
