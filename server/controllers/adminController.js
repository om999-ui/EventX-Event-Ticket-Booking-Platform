const Event = require("../models/Event")

// ========================================
// Get Pending Events
// ========================================

const getPendingEvents = async (req, res) => {
  try {
    const events = await Event.find({
      status: "pending",
    })
      .populate("organizer", "name email")
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    console.error(
      "Get pending events error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to fetch pending events",
      error: error.message,
    })
  }
}

// ========================================
// Approve Event
// ========================================

const approveEvent = async (req, res) => {
  try {
    const event = await Event.findById(
      req.params.id
    )

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    if (event.status === "approved") {
      return res.status(400).json({
        success: false,
        message: "Event is already approved",
      })
    }

    event.status = "approved"

    await event.save()

    res.status(200).json({
      success: true,
      message: "Event approved successfully",
      event,
    })
  } catch (error) {
    console.error(
      "Approve event error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to approve event",
      error: error.message,
    })
  }
}

// ========================================
// Reject Event
// ========================================

const rejectEvent = async (req, res) => {
  try {
    const event = await Event.findById(
      req.params.id
    )

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    if (event.status === "rejected") {
      return res.status(400).json({
        success: false,
        message: "Event is already rejected",
      })
    }

    event.status = "rejected"

    await event.save()

    res.status(200).json({
      success: true,
      message: "Event rejected successfully",
      event,
    })
  } catch (error) {
    console.error(
      "Reject event error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to reject event",
      error: error.message,
    })
  }
}

// ========================================
// Get All Events
// ========================================

const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("organizer", "name email")
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: events.length,
      events,
    })
  } catch (error) {
    console.error(
      "Get all events error:",
      error
    )

    res.status(500).json({
      success: false,
      message: "Failed to fetch events",
      error: error.message,
    })
  }
}

module.exports = {
  getPendingEvents,
  approveEvent,
  rejectEvent,
  getAllEvents,
}