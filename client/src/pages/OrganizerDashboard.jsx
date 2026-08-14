import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  getOrganizerDashboard,
  getOrganizerEvents,
  deleteOrganizerEvent,
} from "../services/organizerService"

function OrganizerDashboard() {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalBookings: 0,
    totalTicketsSold: 0,
    totalRevenue: 0,
  })

  const [events, setEvents] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [deletingId, setDeletingId] = useState(null)

  // ========================================
  // Fetch Dashboard
  // ========================================

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      setError("")

      const [dashboardData, eventsData] =
        await Promise.all([
          getOrganizerDashboard(),
          getOrganizerEvents(),
        ])

      setStats(
        dashboardData.stats || {
          totalEvents: 0,
          totalBookings: 0,
          totalTicketsSold: 0,
          totalRevenue: 0,
        }
      )

      setEvents(eventsData.events || [])
    } catch (error) {
      console.error(
        "Failed to load organizer dashboard:",
        error
      )

      setError(
        error.response?.data?.message ||
          "Failed to load organizer dashboard."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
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

      setEvents((currentEvents) =>
        currentEvents.filter(
          (event) => event._id !== eventId
        )
      )

      const dashboardData =
        await getOrganizerDashboard()

      setStats(
        dashboardData.stats || {
          totalEvents: 0,
          totalBookings: 0,
          totalTicketsSold: 0,
          totalRevenue: 0,
        }
      )
    } catch (error) {
      console.error(
        "Failed to delete event:",
        error
      )

      alert(
        error.response?.data?.message ||
          "Failed to delete event."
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
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5 text-sm sm:text-base">
            Loading organizer dashboard...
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
            Unable to load dashboard
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchDashboard}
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
              Dashboard
            </h1>

            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Manage your events, bookings and ticket sales.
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
            Statistics
        ======================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-10 sm:mt-12">

          {/* Events */}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500">
              Total Events
            </p>

            <p className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">
              {stats.totalEvents}
            </p>

            <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
              Events created
            </p>
          </div>


          {/* Bookings */}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500">
              Total Bookings
            </p>

            <p className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">
              {stats.totalBookings}
            </p>

            <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
              Confirmed bookings
            </p>
          </div>


          {/* Tickets */}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500">
              Tickets Sold
            </p>

            <p className="text-2xl sm:text-3xl font-bold mt-2 sm:mt-3">
              {stats.totalTicketsSold}
            </p>

            <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
              Tickets sold
            </p>
          </div>


          {/* Revenue */}

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
            <p className="text-xs sm:text-sm text-gray-500">
              Revenue
            </p>

            <p className="text-xl sm:text-3xl font-bold mt-2 sm:mt-3 break-words">
              ₹{Number(stats.totalRevenue || 0).toLocaleString("en-IN")}
            </p>

            <p className="text-[11px] sm:text-xs text-gray-500 mt-2">
              From bookings
            </p>
          </div>

        </div>


        {/* ========================================
            Events Section
        ======================================== */}

        <div className="mt-12 sm:mt-14">

          <div className="flex items-end justify-between gap-4 mb-6">

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold">
                Your Events
              </h2>

              <p className="text-gray-500 text-xs sm:text-sm mt-1">
                Manage events created by you.
              </p>
            </div>

            <Link
              to="/organizer/events"
              className="shrink-0 text-xs sm:text-sm text-gray-400 hover:text-white transition"
            >
              View all →
            </Link>

          </div>


          {/* No events */}

          {events.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-14 text-center">

              <div className="text-4xl sm:text-5xl mb-5">
                🎫
              </div>

              <h3 className="text-lg sm:text-xl font-semibold">
                No events yet
              </h3>

              <p className="text-gray-400 text-sm sm:text-base mt-2">
                Create your first event to get started.
              </p>

              <Link
                to="/organizer/events/create"
                className="inline-block mt-6 w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
              >
                Create Event
              </Link>

            </div>
          )}


          {/* Events */}

          {events.length > 0 && (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">

              {events.map((event) => (

                <div
                  key={event._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >

                  {/* Image */}

                  <div className="relative h-44 sm:h-48">

                    <img
                      src={
                        event.image ||
                        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"
                      }
                      alt={event.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"
                      }}
                    />

                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold ${
                          event.status === "approved"
                            ? "bg-green-500/15 text-green-400"
                            : event.status === "rejected"
                              ? "bg-red-500/15 text-red-400"
                              : "bg-yellow-500/15 text-yellow-400"
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>

                  </div>


                  {/* Content */}

                  <div className="p-4 sm:p-5">

                    <p className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-500">
                      {event.category}
                    </p>

                    <h3 className="text-lg sm:text-xl font-semibold mt-2 line-clamp-1">
                      {event.title}
                    </h3>

                    <div className="mt-4 space-y-2 text-xs sm:text-sm text-gray-400">

                      <p className="truncate">
                        📍 {event.city}
                      </p>

                      <p>
                        📅{" "}
                        {new Date(event.date).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>

                    </div>


                    {/* Ticket Stats */}

                    <div className="border-t border-white/10 mt-5 pt-5">

                      <div className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-500">
                          Tickets sold
                        </span>

                        <span className="font-medium">
                          {event.totalTickets -
                            event.availableTickets}
                        </span>
                      </div>

                      <div className="flex justify-between text-xs sm:text-sm mt-2">
                        <span className="text-gray-500">
                          Available
                        </span>

                        <span className="font-medium">
                          {event.availableTickets}
                        </span>
                      </div>

                    </div>


                    {/* Actions */}

                    <div className="grid grid-cols-2 gap-2 mt-5">

                      <Link
                        to={`/organizer/events/${event._id}/bookings`}
                        className="text-center py-3 rounded-lg border border-white/10 text-xs sm:text-sm hover:bg-white/5 transition"
                      >
                        Bookings
                      </Link>

                      <Link
                        to={`/organizer/events/${event._id}/edit`}
                        className="text-center py-3 rounded-lg bg-white text-black text-xs sm:text-sm font-semibold hover:bg-gray-200 transition"
                      >
                        Edit
                      </Link>

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(event._id)
                      }
                      disabled={
                        deletingId === event._id
                      }
                      className="w-full mt-2 py-3 rounded-lg border border-red-500/20 text-red-400 text-xs sm:text-sm hover:bg-red-500/10 transition disabled:opacity-50"
                    >
                      {deletingId === event._id
                        ? "Deleting..."
                        : "Delete Event"}
                    </button>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

      </main>

    </div>
  )
}

export default OrganizerDashboard