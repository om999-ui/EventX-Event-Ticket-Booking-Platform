import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getEventBookings } from "../services/organizerService"

function OrganizerBookings() {
  const { id } = useParams()

  const [bookings, setBookings] = useState([])
  const [event, setEvent] = useState(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true)
        setError("")

        const data = await getEventBookings(id)

        setBookings(data.bookings || [])

        // Event information can be obtained
        // from the first booking
        if (data.bookings?.length > 0) {
          setEvent(data.bookings[0].event)
        }
      } catch (error) {
        console.error(
          "Failed to fetch bookings:",
          error
        )

        setError(
          error.response?.data?.message ||
            "Failed to load bookings."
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
    if (!date) return "Unavailable"

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    )
  }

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

        <div className="text-center">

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
            to="/organizer/dashboard"
            className="inline-block mt-6 px-6 py-3 rounded-xl bg-white text-black font-semibold"
          >
            Back to Dashboard
          </Link>

        </div>

      </div>
    )
  }

  // ========================================
  // Statistics
  // ========================================

  const totalBookings = bookings.length

  const totalTickets = bookings.reduce(
    (total, booking) =>
      total + booking.quantity,
    0
  )

  const totalRevenue = bookings.reduce(
    (total, booking) =>
      total + booking.totalAmount,
    0
  )

  // ========================================
  // Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Back */}

        <Link
          to="/organizer/dashboard"
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to Dashboard
        </Link>

        {/* Header */}

        <div className="mt-10">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Organizer
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Event Bookings
          </h1>

          {event?.title && (
            <p className="text-gray-400 mt-4">
              {event.title}
            </p>
          )}

        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-3 gap-5 mt-10">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Bookings
            </p>

            <p className="text-3xl font-bold mt-2">
              {totalBookings}
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Tickets Sold
            </p>

            <p className="text-3xl font-bold mt-2">
              {totalTickets}
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Revenue
            </p>

            <p className="text-3xl font-bold mt-2">
              ₹{totalRevenue}
            </p>

          </div>

        </div>

        {/* No bookings */}

        {bookings.length === 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-16 text-center">

            <div className="text-5xl mb-5">
              🎟️
            </div>

            <h2 className="text-2xl font-semibold">
              No bookings yet
            </h2>

            <p className="text-gray-400 mt-3">
              No one has booked this event yet.
            </p>

          </div>
        )}

        {/* Bookings */}

        {bookings.length > 0 && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

            {/* Desktop Header */}

            <div className="hidden md:grid grid-cols-[1.5fr_1.5fr_0.7fr_1fr_1fr] gap-4 px-6 py-4 border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">

              <span>
                Customer
              </span>

              <span>
                Booking ID
              </span>

              <span>
                Tickets
              </span>

              <span>
                Amount
              </span>

              <span>
                Booked On
              </span>

            </div>

            {/* Rows */}

            <div>

              {bookings.map((booking) => (

                <div
                  key={booking._id}
                  className="grid md:grid-cols-[1.5fr_1.5fr_0.7fr_1fr_1fr] gap-4 px-6 py-6 border-b border-white/10 last:border-b-0"
                >

                  {/* Customer */}

                  <div>

                    <p className="font-semibold">
                      {booking.user?.name ||
                        "Unknown user"}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {booking.user?.email ||
                        "Email unavailable"}
                    </p>

                  </div>

                  {/* Booking ID */}

                  <div className="flex items-center">

                    <p className="text-xs text-gray-400 break-all">
                      {booking._id}
                    </p>

                  </div>

                  {/* Tickets */}

                  <div className="flex items-center">

                    <span className="font-semibold">
                      {booking.quantity}
                    </span>

                  </div>

                  {/* Amount */}

                  <div className="flex items-center">

                    <span className="font-semibold">
                      ₹{booking.totalAmount}
                    </span>

                  </div>

                  {/* Date */}

                  <div className="flex items-center">

                    <span className="text-sm text-gray-400">
                      {formatDate(
                        booking.createdAt
                      )}
                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>
        )}

      </main>

    </div>
  )
}

export default OrganizerBookings