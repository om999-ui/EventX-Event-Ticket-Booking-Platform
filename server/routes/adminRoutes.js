const express = require("express")

const {
  getPendingEvents,
  approveEvent,
  rejectEvent,
  getAllEvents,
} = require("../controllers/adminController")

const protect = require("../middleware/authMiddleware")
const authorize = require("../middleware/roleMiddleware")

const router = express.Router()

// ========================================
// Admin Event Management
// ========================================

// Get pending events
router.get(
  "/events/pending",
  protect,
  authorize("admin"),
  getPendingEvents
)

// Get all events
router.get(
  "/events",
  protect,
  authorize("admin"),
  getAllEvents
)

// Approve event
router.put(
  "/events/:id/approve",
  protect,
  authorize("admin"),
  approveEvent
)

// Reject event
router.put(
  "/events/:id/reject",
  protect,
  authorize("admin"),
  rejectEvent
)

module.exports = router