const express = require("express")

const router = express.Router()

const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/eventController")

const protect = require("../middleware/authMiddleware")
const authorize = require("../middleware/roleMiddleware")


// Public routes

router.get("/", getEvents)

router.get("/:id", getEventById)


// Organizer + Admin routes

router.post(
  "/",
  protect,
  authorize("organizer", "admin"),
  createEvent
)

router.put(
  "/:id",
  protect,
  authorize("organizer", "admin"),
  updateEvent
)

router.delete(
  "/:id",
  protect,
  authorize("organizer", "admin"),
  deleteEvent
)


module.exports = router