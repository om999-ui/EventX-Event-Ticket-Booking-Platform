const Event = require("../models/Event")
const Booking = require("../models/Booking")

// ========================================
// Get Organizer Dashboard
// ========================================

const getDashboard = async (req, res) => {
  try {
    const organizerId = req.user._id

    // Get organizer's events
    const events = await Event.find({
      organizer: organizerId,
    })

    // Get event IDs
    const eventIds = events.map(
      (event) => event._id
    )

    // Get bookings for organizer's events
    const bookings = await Booking.find({
      event: { $in: eventIds },
      status: "confirmed",
    })

    // Total events
    const totalEvents = events.length

    // Total bookings
    const totalBookings = bookings.length

    // Total tickets sold
    const totalTicketsSold =
      bookings.reduce(
        (total, booking) =>
          total + booking.quantity,
        0
      )

    // Total revenue
    const totalRevenue =
      bookings.reduce(
        (total, booking) =>
          total + booking.totalAmount,
        0
      )

    res.status(200).json({
      success: true,

      stats: {
        totalEvents,
        totalBookings,
        totalTicketsSold,
        totalRevenue,
      },
    })
  } catch (error) {
    console.error(
      "Organizer dashboard error:",
      error
    )

    res.status(500).json({
      success: false,
      message:
        "Failed to load organizer dashboard.",
      error: error.message,
    })
  }
}


// ========================================
// Get Organizer Events
// ========================================

const getOrganizerEvents = async (
  req,
  res
) => {
  try {
    const events = await Event.find({
      organizer: req.user._id,
    }).sort({
      createdAt: -1,
    })

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    console.error(
      "Get organizer events error:",
      error
    )

    res.status(500).json({
      success: false,
      message:
        "Failed to load organizer events.",
      error: error.message,
    })
  }
}


// ========================================
// Create Event
// ========================================

const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      image,
      category,
      venue,
      city,
      date,
      time,
      ticketPrice,
      totalTickets,
    } = req.body

    // Validate required fields
    if (
      !title ||
      !description ||
      !category ||
      !venue ||
      !city ||
      !date ||
      !time ||
      ticketPrice === undefined ||
      !totalTickets
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required event details.",
      })
    }

    // Create event
    const event = await Event.create({
      title,
      description,
      image: image || "",
      category,
      venue,
      city,
      date,
      time,
      ticketPrice,
      totalTickets,
      availableTickets: totalTickets,
      organizer: req.user._id,

      // New events require approval
      status: "pending",
    })

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
      event,
    })
  } catch (error) {
    console.error(
      "Create event error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to create event.",
      error: error.message,
    })
  }
}


// ========================================
// Update Organizer Event
// ========================================

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organizer: req.user._id,
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message:
          "Event not found or you are not the organizer.",
      })
    }

    const {
      title,
      description,
      image,
      category,
      venue,
      city,
      date,
      time,
      ticketPrice,
      totalTickets,
    } = req.body

    if (title !== undefined) {
      event.title = title
    }

    if (description !== undefined) {
      event.description = description
    }

    if (image !== undefined) {
      event.image = image
    }

    if (category !== undefined) {
      event.category = category
    }

    if (venue !== undefined) {
      event.venue = venue
    }

    if (city !== undefined) {
      event.city = city
    }

    if (date !== undefined) {
      event.date = date
    }

    if (time !== undefined) {
      event.time = time
    }

    if (ticketPrice !== undefined) {
      event.ticketPrice = ticketPrice
    }

    if (totalTickets !== undefined) {
      const ticketsSold =
        event.totalTickets -
        event.availableTickets

      if (totalTickets < ticketsSold) {
        return res.status(400).json({
          success: false,
          message:
            "Total tickets cannot be less than tickets already sold.",
        })
      }

      event.totalTickets = totalTickets

      event.availableTickets =
        totalTickets - ticketsSold
    }

    // Organizer changes require admin approval again
if (event.status === "approved") {
  event.status = "pending"
}

    await event.save()

    res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      event,
    })
  } catch (error) {
    console.error(
      "Update event error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to update event.",
      error: error.message,
    })
  }
}


// ========================================
// Delete Organizer Event
// ========================================

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      organizer: req.user._id,
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message:
          "Event not found or you are not the organizer.",
      })
    }

    // Prevent deleting event with bookings
    const bookingCount =
      await Booking.countDocuments({
        event: event._id,
        status: "confirmed",
      })

    if (bookingCount > 0) {
      return res.status(400).json({
        success: false,
        message:
          "This event has confirmed bookings and cannot be deleted.",
      })
    }

    await event.deleteOne()

    res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
    })
  } catch (error) {
    console.error(
      "Delete event error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to delete event.",
      error: error.message,
    })
  }
}


// ========================================
// Get Event Bookings
// ========================================

const getEventBookings = async (
  req,
  res
) => {
  try {
    // First verify the event belongs
    // to this organizer
    const event = await Event.findOne({
      _id: req.params.id,
      organizer: req.user._id,
    })

    if (!event) {
      return res.status(404).json({
        success: false,
        message:
          "Event not found or you are not the organizer.",
      })
    }

  const bookings = await Booking.find({
  event: event._id,
  status: "confirmed",
})
  .populate("user", "name email")
  .populate(
    "event",
    "title city venue ticketPrice image date time"
  )
  .sort({
    createdAt: -1,
  })

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    })
  } catch (error) {
    console.error(
      "Get event bookings error:",
      error
    )

    res.status(500).json({
      success: false,
      message:
        "Failed to load event bookings.",
      error: error.message,
    })
  }
}


module.exports = {
  getDashboard,
  getOrganizerEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventBookings,
}