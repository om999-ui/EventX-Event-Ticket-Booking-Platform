const crypto = require("crypto")

const Event = require("../models/Event")
const Booking = require("../models/Booking")
const {
  createPaymentOrder,
} = require("../services/paymentService")

// ========================================
// Create Razorpay Order
// ========================================

const createOrder = async (req, res) => {
  try {
    const { eventId, quantity } = req.body

    if (!eventId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Event ID and quantity are required",
      })
    }

    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      })
    }

    // Get event from database
    const event = await Event.findById(eventId)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    // Check available tickets
    if (event.availableTickets < quantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough tickets available",
      })
    }

    // Calculate amount on backend
    const totalAmount = event.ticketPrice * quantity

    const receipt = `eventx_${Date.now()}`

    const order = await createPaymentOrder({
      amount: totalAmount,
      receipt,
    })

    res.status(201).json({
      success: true,
      message: "Payment order created successfully",

      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },

      eventId: event._id,
      quantity,
      totalAmount,
    })
  } catch (error) {
    console.error("Create payment order error:", error)

    res.status(500).json({
      success: false,
      message: "Failed to create payment order",
      error: error.message,
    })
  }
}


// ========================================
// Verify Razorpay Payment
// ========================================

const verifyPayment = async (req, res) => {
  try {
    const {
      eventId,
      quantity,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body

    if (
      !eventId ||
      !quantity ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment details are incomplete",
      })
    }

    // Create signature
    const generatedSignature = crypto
      .createHmac(
        "sha256",
        process.env.RAZORPAY_KEY_SECRET
      )
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex")

    // Compare signatures
    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      })
    }

    // Get event
    const event = await Event.findById(eventId)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    // Check ticket availability again
    if (event.availableTickets < quantity) {
      return res.status(400).json({
        success: false,
        message: "Tickets are no longer available",
      })
    }

    // Calculate total from database
    const totalAmount = event.ticketPrice * quantity

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      event: event._id,
      quantity,
      totalAmount,
      status: "confirmed",
    })

    // Reduce available tickets
    event.availableTickets -= quantity

    await event.save()

    res.status(200).json({
      success: true,
      message: "Payment verified and booking confirmed",

      booking: {
        id: booking._id,
        event: event.title,
        quantity: booking.quantity,
        totalAmount: booking.totalAmount,
        status: booking.status,
      },
    })
  } catch (error) {
    console.error("Payment verification error:", error)

    res.status(500).json({
      success: false,
      message: "Payment verification failed",
      error: error.message,
    })
  }
}


module.exports = {
  createOrder,
  verifyPayment,
}