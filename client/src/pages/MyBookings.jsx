import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getMyBookings } from "../services/bookingService"

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true)

        const data = await getMyBookings()

        setBookings(data.bookings || [])
      } catch (error) {
        console.error(
          "Failed to fetch bookings:",
          error
        )

        setError(
          error.response?.data?.message ||
            "Failed to load your bookings."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  // ========================================
  // Format Event Date
  // ========================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable"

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
  // Format Booking Date
  // ========================================

  const formatBookingDate = (date) => {
    if (!date) return "Unavailable"

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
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
            Loading your bookings...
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
            Something went wrong
          </h1>

          <p className="text-gray-400 mt-3">
            {error}
          </p>

          <Link
            to="/events"
            className="inline-block mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Explore Events
          </Link>

        </div>

      </div>
    )
  }

  // ========================================
  // Main Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* ========================================
            Header
        ======================================== */}

        <div className="max-w-3xl">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Your Account
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            My Bookings
          </h1>

          <p className="text-gray-400 mt-4">
            View and manage your event bookings.
          </p>

        </div>

        {/* ========================================
            No Bookings
        ======================================== */}

        {bookings.length === 0 && (
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-16 text-center">

            <div className="text-5xl mb-5">
              🎟️
            </div>

            <h2 className="text-2xl font-semibold">
              No bookings yet
            </h2>

            <p className="text-gray-400 mt-3">
              You haven't booked any events yet.
            </p>

            <Link
              to="/events"
              className="inline-block mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
            >
              Explore Events
            </Link>

          </div>
        )}

        {/* ========================================
            Bookings
        ======================================== */}

        {bookings.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mt-12">

            {bookings.map((booking) => {

              const event = booking.event

              const isConfirmed =
                booking.status === "confirmed"

              return (
                <div
                  key={booking._id}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-white/20 transition"
                >

                  {/* ========================================
                      Event Image
                  ======================================== */}

                  <div className="relative h-64 overflow-hidden">

                    <img
                      src={
                        event?.image ||
                        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                      }
                      alt={
                        event?.title ||
                        "Event"
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                      }}
                    />

                    {/* Image Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                    {/* Status */}

                    <div className="absolute top-4 right-4">

                      <span
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                          isConfirmed
                            ? "bg-green-500/15 text-green-400 border border-green-500/20"
                            : "bg-red-500/15 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {booking.status
                          ? booking.status.toUpperCase()
                          : "UNKNOWN"}
                      </span>

                    </div>

                    {/* Category */}

                    <div className="absolute bottom-4 left-5">

                      <p className="text-xs uppercase tracking-[0.25em] text-gray-300">
                        {event?.category ||
                          "Event"}
                      </p>

                    </div>

                  </div>

                  {/* ========================================
                      Content
                  ======================================== */}

                  <div className="p-6">

                    {/* Title */}

                    <h2 className="text-2xl font-bold">
                      {event?.title ||
                        "Event unavailable"}
                    </h2>

                    {/* Event Details */}

                    <div className="mt-5 grid sm:grid-cols-2 gap-4">

                      <div>

                        <p className="text-xs text-gray-500">
                          Location
                        </p>

                        <p className="text-sm text-gray-300 mt-1">
                          📍{" "}
                          {event?.city ||
                            "Unavailable"}
                        </p>

                      </div>

                      <div>

                        <p className="text-xs text-gray-500">
                          Date
                        </p>

                        <p className="text-sm text-gray-300 mt-1">
                          📅{" "}
                          {formatDate(
                            event?.date
                          )}
                        </p>

                      </div>

                      <div>

                        <p className="text-xs text-gray-500">
                          Venue
                        </p>

                        <p className="text-sm text-gray-300 mt-1">
                          🏢{" "}
                          {event?.venue ||
                            "Unavailable"}
                        </p>

                      </div>

                      <div>

                        <p className="text-xs text-gray-500">
                          Time
                        </p>

                        <p className="text-sm text-gray-300 mt-1">
                          🕐{" "}
                          {event?.time ||
                            "Unavailable"}
                        </p>

                      </div>

                    </div>

                    {/* ========================================
                        Booking Summary
                    ======================================== */}

                    <div className="border-t border-white/10 mt-6 pt-6">

                      <div className="grid grid-cols-3 gap-4">

                        {/* Tickets */}

                        <div>

                          <p className="text-xs text-gray-500">
                            Tickets
                          </p>

                          <p className="text-lg font-semibold mt-1">
                            {booking.quantity}
                          </p>

                        </div>

                        {/* Total */}

                        <div>

                          <p className="text-xs text-gray-500">
                            Total Paid
                          </p>

                          <p className="text-lg font-semibold mt-1">
                            ₹
                            {booking.totalAmount}
                          </p>

                        </div>

                        {/* Booking Date */}

                        <div>

                          <p className="text-xs text-gray-500">
                            Booked On
                          </p>

                          <p className="text-sm font-medium mt-1">
                            {formatBookingDate(
                              booking.createdAt
                            )}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* ========================================
                        Payment Status
                    ======================================== */}

                    <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">

                      <div className="flex items-center justify-between">

                        <div>

                          <p className="text-xs text-gray-500">
                            Payment Status
                          </p>

                          <p className="text-sm font-semibold text-green-400 mt-1">
                            ✓ Payment Successful
                          </p>

                        </div>

                        <div className="text-right">

                          <p className="text-xs text-gray-500">
                            Booking ID
                          </p>

                          <p className="text-xs text-gray-400 mt-1 max-w-[130px] truncate">
                            {booking._id}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* ========================================
                        Actions
                    ======================================== */}

                    <div className="flex flex-col sm:flex-row gap-3 mt-6">

                      {/* View Event */}

                      {event?._id && (
                        <Link
                          to={`/events/${event._id}`}
                          className="flex-1 text-center py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition"
                        >
                          View Event
                        </Link>
                      )}

                      {/* View Ticket */}

                      <Link
                        to={`/my-bookings/${booking._id}`}
                        className="flex-1 text-center py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                      >
                        View Ticket
                      </Link>

                    </div>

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

export default MyBookings