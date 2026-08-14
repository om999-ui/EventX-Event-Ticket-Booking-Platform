import api from "./api"

// ========================================
// Get Organizer Dashboard
// ========================================

export const getOrganizerDashboard = async () => {
  const response = await api.get("/organizer/dashboard")

  return response.data
}

// ========================================
// Get Organizer Events
// ========================================

export const getOrganizerEvents = async () => {
  const response = await api.get("/organizer/events")

  return response.data
}

// ========================================
// Create Event
// ========================================

export const createOrganizerEvent = async (eventData) => {
  const response = await api.post(
    "/organizer/events",
    eventData
  )

  return response.data
}

// ========================================
// Update Event
// ========================================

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

// ========================================
// Delete Event
// ========================================

export const deleteOrganizerEvent = async (eventId) => {
  const response = await api.delete(
    `/organizer/events/${eventId}`
  )

  return response.data
}

// ========================================
// Get Event Bookings
// ========================================

export const getEventBookings = async (eventId) => {
  const response = await api.get(
    `/organizer/events/${eventId}/bookings`
  )

  return response.data
}