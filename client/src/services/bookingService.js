import api from "./api"

// Create a booking
export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings", bookingData)

  return response.data
}


// Get logged-in user's bookings
export const getMyBookings = async () => {
  const response = await api.get("/bookings/my")

  return response.data
}