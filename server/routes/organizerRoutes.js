const express = require("express")

const {
  getDashboard,
  getOrganizerEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventBookings,
} = require("../controllers/organizerController")

const protect = require("../middleware/authMiddleware")
const organizer = require("../middleware/organizerMiddleware")

const router = express.Router()

// ========================================
// Organizer Dashboard
// ========================================

router.get(
  "/dashboard",
  protect,
  organizer,
  getDashboard
)

// ========================================
// Organizer Events
// ========================================

// Get organizer's events
router.get(
  "/events",
  protect,
  organizer,
  getOrganizerEvents
)

// Create event
router.post(
  "/events",
  protect,
  organizer,
  createEvent
)

// Update event
router.put(
  "/events/:id",
  protect,
  organizer,
  updateEvent
)

// Delete event
router.delete(
  "/events/:id",
  protect,
  organizer,
  deleteEvent
)

// ========================================
// Event Bookings
// ========================================

router.get(
  "/events/:id/bookings",
  protect,
  organizer,
  getEventBookings
)

module.exports = router