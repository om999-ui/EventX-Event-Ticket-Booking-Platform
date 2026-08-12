const Booking = require("../models/Booking")
const Event = require("../models/Event")

// =========================
// Create Booking
// =========================

const createBooking = async (req, res) => {
  try {
    const { eventId, quantity } = req.body

    // Check required fields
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

    // Find event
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

    // Calculate total
    const totalAmount = event.ticketPrice * quantity

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      event: event._id,
      quantity,
      totalAmount,
    })

    // Reduce available tickets
    event.availableTickets -= quantity

    await event.save()

    // Response
    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",

      booking: {
        id: booking._id,
        event: event.title,
        quantity: booking.quantity,
        totalAmount: booking.totalAmount,
        status: booking.status,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Booking failed",
      error: error.message,
    })
  }
}


// =========================
// Get My Bookings
// =========================

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate("event")
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
      error: error.message,
    })
  }
}


module.exports = {
  createBooking,
  getMyBookings,
}