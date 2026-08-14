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

    // Validate required fields
    if (!eventId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "Event ID and quantity are required",
      })
    }

    // Validate quantity
    if (quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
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

    // Check available tickets
    if (event.availableTickets < quantity) {
      return res.status(400).json({
        success: false,
        message: "Not enough tickets available",
      })
    }

    // Calculate amount on backend
    const totalAmount =
      event.ticketPrice * quantity

    // Create unique receipt
    const receipt = `eventx_${Date.now()}`

    // Create Razorpay order
    const order = await createPaymentOrder({
      amount: totalAmount,
      receipt,
    })

    // Send order details to frontend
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
    console.error(
      "Create payment order error:",
      error
    )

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

    // Validate payment details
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


    // ========================================
    // Generate Razorpay Signature
    // ========================================

    const generatedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_KEY_SECRET
        )
        .update(
          `${razorpay_order_id}|${razorpay_payment_id}`
        )
        .digest("hex")


    // ========================================
    // Verify Signature
    // ========================================

    if (
      generatedSignature !==
      razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      })
    }


    // ========================================
    // Get Event
    // ========================================

    const event = await Event.findById(eventId)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }


    // ========================================
    // Check Ticket Availability
    // ========================================

    if (
      event.availableTickets < quantity
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Tickets are no longer available",
      })
    }


    // ========================================
    // Calculate Total
    // ========================================

    const totalAmount =
      event.ticketPrice * quantity


    // ========================================
    // Prevent Duplicate Booking
    // ========================================

    const existingBooking =
      await Booking.findOne({
        razorpayPaymentId:
          razorpay_payment_id,
      })

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message:
          "This payment has already been processed",
      })
    }


    // ========================================
    // Create Booking
    // ========================================

    const booking =
      await Booking.create({
        user: req.user._id,

        event: event._id,

        quantity,

        totalAmount,

        status: "confirmed",

        // Save Razorpay details
        razorpayOrderId:
          razorpay_order_id,

        razorpayPaymentId:
          razorpay_payment_id,
      })


    // ========================================
    // Reduce Available Tickets
    // ========================================

    event.availableTickets -= quantity

    await event.save()


    // ========================================
    // Response
    // ========================================

    res.status(200).json({
      success: true,

      message:
        "Payment verified and booking confirmed",

      booking: {
        id: booking._id,

        event: event.title,

        quantity:
          booking.quantity,

        totalAmount:
          booking.totalAmount,

        status:
          booking.status,

        razorpayOrderId:
          booking.razorpayOrderId,

        razorpayPaymentId:
          booking.razorpayPaymentId,
      },
    })

  } catch (error) {
    console.error(
      "Payment verification error:",
      error
    )

    res.status(500).json({
      success: false,
      message:
        "Payment verification failed",
      error: error.message,
    })
  }
}


// ========================================
// Exports
// ========================================

module.exports = {
  createOrder,
  verifyPayment,
}