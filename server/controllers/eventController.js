const Event = require("../models/Event")


// ========================================
// Get Approved Events
// ========================================

const getEvents = async (req, res) => {
  try {
    const events = await Event.find({
      status: "approved",
    })
      .populate("organizer", "name email")
      .sort({ date: 1 })

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch events",
      error: error.message,
    })
  }
}


// ========================================
// Get Single Event
// ========================================

const getEventById = async (req, res) => {
  try {
    const event = await Event.findOne({
      _id: req.params.id,
      status: "approved",
    }).populate("organizer", "name email")

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    res.status(200).json({
      success: true,
      event,
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch event",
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
      totalTickets === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required event details",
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
      status: "pending",
    })

    res.status(201).json({
      success: true,
      message: "Event created successfully and is awaiting approval",
      event,
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create event",
      error: error.message,
    })
  }
}


// ========================================
// Update Event
// ========================================

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    // Organizer can only update their own event
    if (
      req.user.role === "organizer" &&
      event.organizer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own events",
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

    event.title = title ?? event.title
    event.description = description ?? event.description
    event.image = image ?? event.image
    event.category = category ?? event.category
    event.venue = venue ?? event.venue
    event.city = city ?? event.city
    event.date = date ?? event.date
    event.time = time ?? event.time
    event.ticketPrice = ticketPrice ?? event.ticketPrice

    // Update ticket quantity
    if (totalTickets !== undefined) {
      const soldTickets =
        event.totalTickets - event.availableTickets

      if (totalTickets < soldTickets) {
        return res.status(400).json({
          success: false,
          message: "Total tickets cannot be less than tickets already sold",
        })
      }

      event.totalTickets = totalTickets
      event.availableTickets =
        totalTickets - soldTickets
    }

    // Organizer updates require approval again
    if (req.user.role === "organizer") {
      event.status = "pending"
    }

    await event.save()

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      event,
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update event",
      error: error.message,
    })
  }
}


// ========================================
// Delete Event
// ========================================

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    // Organizer can only delete their own event
    if (
      req.user.role === "organizer" &&
      event.organizer.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own events",
      })
    }

    await event.deleteOne()

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete event",
      error: error.message,
    })
  }
}


module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
}