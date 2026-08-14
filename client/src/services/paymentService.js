import api from "./api"

// ========================================
// Create Razorpay Order
// ========================================

export const createPaymentOrder = async (
  eventId,
  quantity
) => {
  const response = await api.post(
    "/payments/create-order",
    {
      eventId,
      quantity,
    }
  )

  return response.data
}

// ========================================
// Verify Razorpay Payment
// ========================================

export const verifyPayment = async (paymentData) => {
  const response = await api.post(
    "/payments/verify",
    paymentData
  )

  return response.data
}