const Razorpay = require("razorpay")

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// Create Razorpay order
const createPaymentOrder = async ({ amount, receipt }) => {
  const options = {
    amount: Math.round(amount * 100), // Razorpay uses paise
    currency: "INR",
    receipt,
  }

  const order = await razorpay.orders.create(options)

  return order
}

module.exports = {
  createPaymentOrder,
}