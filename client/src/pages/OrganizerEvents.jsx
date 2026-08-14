import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  getOrganizerEvents,
  deleteOrganizerEvent,
} from "../services/organizerService"
import { useToast } from "../context/ToastContext"

function OrganizerEvents() {
  const { showToast } = useToast()

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deletingId, setDeletingId] = useState(null)

  // ========================================
  // Category Fallback Images
  // ========================================

  const getFallbackImage = (category) => {
    const images = {
      Music:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",

      Comedy:
        "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=900&q=80",

      Sports:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",

      Technology:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",

      Workshop:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80",

      Other:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    }

    return images[category] || images.Other
  }

  // ========================================
  // Load Organizer Events
  // ========================================

  const fetchEvents = async () => {
    try {
      setLoading(true)
      setError("")

      const data = await getOrganizerEvents()

      setEvents(data.events || [])
    } catch (error) {
      console.error(
        "Failed to load organizer events:",
        error
      )

      const message =
        error.response?.data?.message ||
        "Failed to load your events."

      setError(message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  // ========================================
  // Delete Event
  // ========================================

  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingId(eventId)

      await deleteOrganizerEvent(eventId)

      setEvents((current) =>
        current.filter(
          (event) => event._id !== eventId
        )
      )

      showToast(
        "Event deleted successfully.",
        "success"
      )
    } catch (error) {
      console.error(
        "Failed to delete event:",
        error
      )

      showToast(
        error.response?.data?.message ||
          "Failed to delete event.",
        "error"
      )
    } finally {
      setDeletingId(null)
    }
  }

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5 text-sm sm:text-base">
            Loading your events...
          </p>
        </div>
      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-5 sm:px-6">
        <div className="text-center max-w-md w-full">

          <div className="text-4xl sm:text-5xl mb-5">
            ⚠️
          </div>

          <h1 className="text-xl sm:text-2xl font-bold">
            Unable to load events
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-3">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchEvents}
            className="mt-7 w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Try Again
          </button>

        </div>
      </div>
    )
  }

  // ========================================
  // Dashboard
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">

        {/* ========================================
            Header
        ======================================== */}

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div className="max-w-2xl">

            <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
              Organizer
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
              My Events
            </h1>

            <p className="text-gray-400 text-sm sm:text-base mt-3 sm:mt-4">
              Manage the events you have created.
            </p>

          </div>

          <Link
            to="/organizer/events/create"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            + Create Event
          </Link>

        </div>


        {/* ========================================
            Events
        ======================================== */}

        {events.length === 0 ? (

          <div className="mt-10 sm:mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-14 text-center">

            <div className="text-4xl sm:text-5xl mb-5">
              🎟️
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold">
              No events yet
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-md mx-auto">
              Create your first event and submit it
              for admin approval.
            </p>

            <Link
              to="/organizer/events/create"
              className="inline-flex items-center justify-center mt-7 w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
            >
              Create Your First Event
            </Link>

          </div>

        ) : (

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-12">

            {events.map((event) => {

              const ticketsSold =
                event.totalTickets -
                event.availableTickets

              const fallbackImage =
                getFallbackImage(event.category)

              return (

                <div
                  key={event._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >

                  {/* Image */}

                  <div className="relative h-48 sm:h-52 bg-gray-900">

                    <img
                      src={
                        event.image ||
                        fallbackImage
                      }
                      alt={event.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        if (
                          e.currentTarget.src !==
                          fallbackImage
                        ) {
                          e.currentTarget.src =
                            fallbackImage
                        }
                      }}
                    />

                    {/* Status */}

                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4">

                      <span
                        className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold ${
                          event.status === "approved"
                            ? "bg-green-500/15 text-green-400"
                            : event.status === "rejected"
                              ? "bg-red-500/15 text-red-400"
                              : "bg-yellow-500/15 text-yellow-400"
                        }`}
                      >
                        {event.status?.toUpperCase()}
                      </span>

                    </div>

                  </div>


                  {/* Content */}

                  <div className="p-4 sm:p-6">

                    <p className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-500">
                      {event.category}
                    </p>

                    <h2 className="text-lg sm:text-xl font-semibold mt-2 line-clamp-1">
                      {event.title}
                    </h2>

                    <p className="text-gray-400 text-xs sm:text-sm mt-3 line-clamp-2 leading-relaxed">
                      {event.description}
                    </p>


                    {/* Details */}

                    <div className="mt-5 space-y-2 text-xs sm:text-sm text-gray-400">

                      <p className="break-words">
                        📍 {event.venue}, {event.city}
                      </p>

                      <p>
                        📅{" "}
                        {event.date
                          ? new Date(
                              event.date
                            ).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              }
                            )
                          : "Date not available"}
                      </p>

                      <p>
                        🎟️ ₹
                        {Number(
                          event.ticketPrice || 0
                        ).toLocaleString("en-IN")}
                      </p>

                      <p>
                        👥 {ticketsSold} /{" "}
                        {event.totalTickets} sold
                      </p>

                    </div>


                    {/* Actions */}

                    <div className="grid grid-cols-2 gap-2 sm:gap-3 mt-6">

                      <Link
                        to={`/organizer/events/${event._id}/edit`}
                        className="py-3 rounded-xl border border-white/10 text-center text-xs sm:text-sm text-gray-300 font-semibold hover:bg-white/5 transition"
                      >
                        Edit
                      </Link>

                      <Link
                        to={`/organizer/events/${event._id}/bookings`}
                        className="py-3 rounded-xl bg-white text-black text-center text-xs sm:text-sm font-semibold hover:bg-gray-200 transition"
                      >
                        Bookings
                      </Link>

                    </div>


                    {/* Delete */}

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(event._id)
                      }
                      disabled={
                        deletingId === event._id
                      }
                      className="w-full mt-3 py-3 rounded-xl border border-red-500/20 text-red-400 text-xs sm:text-sm font-semibold hover:bg-red-500/10 transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingId === event._id
                        ? "Deleting..."
                        : "Delete Event"}
                    </button>

                  </div>

                </div>

              )
            })}

          </div>

        )}

      </main>

    </div>
  )
}

export default OrganizerEvents