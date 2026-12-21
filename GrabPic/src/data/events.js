export const events = [
  { id: 'christmas-2026', name: 'Christmas 2026', eventDate: '2026-12-12', albumEndDate: '2027-01-12', status: 'Open' },
  { id: 'team-dinner', name: 'Team Dinner', eventDate: '2027-02-02', albumEndDate: '2027-03-02', status: 'Open' },
  { id: 'spring-gala-2026', name: 'Spring Gala 2026', eventDate: '2026-03-14', albumEndDate: '2026-04-14', status: 'Closed' },
]

export function getEvents() {
  return [...JSON.parse(sessionStorage.getItem('createdEvents') || '[]'), ...events]
}

export function formatDate(date) {
  return new Date(date + 'T12:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
