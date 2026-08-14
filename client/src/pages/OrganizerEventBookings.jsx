import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getEventBookings } from "../services/organizerService"

function OrganizerEventBookings() {
  const { id } = useParams()

  const [event, setEvent] = useState(null)
  const [bookings, setBookings] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // ========================================
  // Fetch Event + Bookings
  // ========================================

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true)
        setError("")

        const data = await getEventBookings(id)

        setBookings(data.bookings || [])

        // Event information is not returned
        // by the booking API, so we use the
        // booking event if available.
        if (data.bookings?.length > 0) {
          setEvent(data.bookings[0].event)
        }
      } catch (error) {
        console.error(
          "Failed to load event bookings:",
          error
        )

        setError(
          error.response?.data?.message ||
            "Failed to load event bookings."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [id])

  // ========================================
  // Format Date
  // ========================================

  const formatDate = (date) => {
    if (!date) {
      return "Date unavailable"
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    )
  }

  const formatDateTime = (date) => {
    if (!date) {
      return "Date unavailable"
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }
    )
  }

  // ========================================
  // Calculate Statistics
  // ========================================

  const totalBookings = bookings.length

  const totalTicketsSold = bookings.reduce(
    (total, booking) =>
      total + Number(booking.quantity || 0),
    0
  )

  const totalRevenue = bookings.reduce(
    (total, booking) =>
      total + Number(booking.totalAmount || 0),
    0
  )

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5">
            Loading bookings...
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
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center max-w-md">

          <div className="text-5xl mb-5">
            ⚠️
          </div>

          <h1 className="text-2xl font-bold">
            Unable to load bookings
          </h1>

          <p className="text-gray-400 mt-3">
            {error}
          </p>

          <Link
            to="/organizer/events"
            className="inline-block mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Back to My Events
          </Link>

        </div>

      </div>
    )
  }

  // ========================================
  // Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Back */}

        <Link
          to="/organizer/events"
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to My Events
        </Link>

        {/* Header */}

        <div className="mt-10">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Organizer
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Event Bookings
          </h1>

          <p className="text-gray-400 mt-4">
            View customers and ticket sales for this event.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-3 gap-5 mt-12">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Total Bookings
            </p>

            <p className="text-3xl font-bold mt-3">
              {totalBookings}
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Tickets Sold
            </p>

            <p className="text-3xl font-bold mt-3">
              {totalTicketsSold}
            </p>

          </div>

          <div className="rounded-2xl border border-green-500/10 bg-green-500/5 p-6">

            <p className="text-sm text-gray-500">
              Revenue
            </p>

            <p className="text-3xl font-bold mt-3 text-green-400">
              ₹{totalRevenue}
            </p>

          </div>

        </div>

        {/* Event Information */}

        {event && (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-xs uppercase tracking-wider text-gray-500">
              Event
            </p>

            <h2 className="text-2xl font-semibold mt-2">
              {event.title}
            </h2>

            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-gray-400">

              <span>
                📍 {event.city}
              </span>

              <span>
                🏢 {event.venue}
              </span>

              <span>
                🎟️ ₹{event.ticketPrice}
              </span>

            </div>

          </div>
        )}

        {/* No Bookings */}

        {bookings.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-16 text-center">

            <div className="text-5xl mb-5">
              🎟️
            </div>

            <h2 className="text-2xl font-semibold">
              No bookings yet
            </h2>

            <p className="text-gray-400 mt-3">
              No users have booked tickets for this event yet.
            </p>

          </div>
        )}

        {/* Bookings Table */}

        {bookings.length > 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

            <div className="overflow-x-auto">

              <table className="w-full text-left">

                <thead className="border-b border-white/10">

                  <tr className="text-xs uppercase tracking-wider text-gray-500">

                    <th className="px-6 py-4">
                      Customer
                    </th>

                    <th className="px-6 py-4">
                      Tickets
                    </th>

                    <th className="px-6 py-4">
                      Amount
                    </th>

                    <th className="px-6 py-4">
                      Status
                    </th>

                    <th className="px-6 py-4">
                      Booked On
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {bookings.map((booking) => (

                    <tr
                      key={booking._id}
                      className="border-b border-white/5 last:border-b-0"
                    >

                      {/* Customer */}

                      <td className="px-6 py-5">

                        <p className="font-medium">
                          {booking.user?.name ||
                            "Unknown User"}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          {booking.user?.email ||
                            "Email unavailable"}
                        </p>

                        <p className="text-[11px] text-gray-600 mt-2 break-all">
                          ID: {booking._id}
                        </p>

                      </td>

                      {/* Tickets */}

                      <td className="px-6 py-5">

                        <span className="font-semibold">
                          {booking.quantity}
                        </span>

                      </td>

                      {/* Amount */}

                      <td className="px-6 py-5">

                        <span className="font-semibold">
                          ₹{booking.totalAmount}
                        </span>

                      </td>

                      {/* Status */}

                      <td className="px-6 py-5">

                        <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-green-500/15 text-green-400">
                          {booking.status}
                        </span>

                      </td>

                      {/* Date */}

                      <td className="px-6 py-5 text-sm text-gray-400">
                        {formatDateTime(
                          booking.createdAt
                        )}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>
        )}

      </main>

    </div>
  )
}

export default OrganizerEventBookings