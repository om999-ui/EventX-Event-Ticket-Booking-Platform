import api from "./api"

// Get organizer dashboard statistics
export const getOrganizerDashboard = async () => {
  const response = await api.get("/organizer/dashboard")

  return response.data
}

// Get organizer events
export const getOrganizerEvents = async () => {
  const response = await api.get("/organizer/events")

  return response.data
}

// Create event
export const createOrganizerEvent = async (eventData) => {
  const response = await api.post(
    "/organizer/events",
    eventData
  )

  return response.data
}

// Update event
export const updateOrganizerEvent = async (
  eventId,
  eventData
) => {
  const response = await api.put(
    `/organizer/events/${eventId}`,
    eventData
  )

  return response.data
}

// Delete event
export const deleteOrganizerEvent = async (
  eventId
) => {
  const response = await api.delete(
    `/organizer/events/${eventId}`
  )

  return response.data
}

// Get bookings for an event
export const getEventBookings = async (
  eventId
) => {
  const response = await api.get(
    `/organizer/events/${eventId}/bookings`
  )

  return response.data
}