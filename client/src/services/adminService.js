import api from "./api"

// ========================================
// Get Pending Events
// ========================================

export const getPendingEvents = async () => {
  const response = await api.get(
    "/admin/events/pending"
  )

  return response.data
}

// ========================================
// Get All Events
// ========================================

export const getAllAdminEvents = async () => {
  const response = await api.get(
    "/admin/events"
  )

  return response.data
}

// ========================================
// Approve Event
// ========================================

export const approveEvent = async (eventId) => {
  const response = await api.put(
    `/admin/events/${eventId}/approve`
  )

  return response.data
}

// ========================================
// Reject Event
// ========================================

export const rejectEvent = async (eventId) => {
  const response = await api.put(
    `/admin/events/${eventId}/reject`
  )

  return response.data
}