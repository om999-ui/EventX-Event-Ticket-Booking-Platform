import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getMyBookings } from "../services/bookingService"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true)
        setError("")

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

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable"
    }

    return parsedDate.toLocaleDateString(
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

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return "Unavailable"
    }

    return parsedDate.toLocaleDateString(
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
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5 text-sm sm:text-base">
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
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-4 sm:px-6">

        <div className="text-center max-w-md">

          <div className="text-5xl mb-5">
            ⚠️
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            Something went wrong
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base">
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

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">

        {/* ========================================
            Header
        ======================================== */}

        <div className="max-w-3xl">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Your Account
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            My Bookings
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-4">
            View and manage your event bookings.
          </p>

        </div>


        {/* ========================================
            No Bookings
        ======================================== */}

        {bookings.length === 0 && (
          <div className="mt-10 sm:mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12 md:p-16 text-center">

            <div className="text-5xl mb-5">
              🎟️
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold">
              No bookings yet
            </h2>

            <p className="text-gray-400 text-sm sm:text-base mt-3">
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
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mt-10 sm:mt-12">

            {bookings.map((booking) => {

              const event = booking.event

              const isConfirmed =
                booking.status === "confirmed"

              return (
                <div
                  key={booking._id}
                  className="group overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 hover:border-white/20 transition"
                >

                  {/* ========================================
                      Event Image
                  ======================================== */}

                  <div className="relative h-52 sm:h-60 md:h-64 overflow-hidden">

                    <img
                      src={
                        event?.image ||
                        FALLBACK_IMAGE
                      }
                      alt={
                        event?.title ||
                        "Event"
                      }
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      onError={(e) => {
                        if (
                          e.currentTarget.src !==
                          FALLBACK_IMAGE
                        ) {
                          e.currentTarget.src =
                            FALLBACK_IMAGE
                        }
                      }}
                    />

                    {/* Image Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />


                    {/* Status */}

                    <div className="absolute top-3 sm:top-4 right-3 sm:right-4">

                      <span
                        className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold ${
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

                    <div className="absolute bottom-4 left-4 sm:left-5">

                      <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-gray-300">
                        {event?.category ||
                          "Event"}
                      </p>

                    </div>

                  </div>


                  {/* ========================================
                      Content
                  ======================================== */}

                  <div className="p-5 sm:p-6">

                    {/* Title */}

                    <h2 className="text-xl sm:text-2xl font-bold break-words">
                      {event?.title ||
                        "Event unavailable"}
                    </h2>


                    {/* Event Details */}

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">

                      {/* Location */}

                      <div className="min-w-0">

                        <p className="text-xs text-gray-500">
                          Location
                        </p>

                        <p className="text-sm text-gray-300 mt-1 break-words">
                          📍{" "}
                          {event?.city ||
                            "Unavailable"}
                        </p>

                      </div>


                      {/* Date */}

                      <div className="min-w-0">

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


                      {/* Venue */}

                      <div className="min-w-0">

                        <p className="text-xs text-gray-500">
                          Venue
                        </p>

                        <p className="text-sm text-gray-300 mt-1 break-words">
                          🏢{" "}
                          {event?.venue ||
                            "Unavailable"}
                        </p>

                      </div>


                      {/* Time */}

                      <div className="min-w-0">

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

                      <div className="grid grid-cols-3 gap-3 sm:gap-4">

                        {/* Tickets */}

                        <div className="min-w-0">

                          <p className="text-[10px] sm:text-xs text-gray-500">
                            Tickets
                          </p>

                          <p className="text-base sm:text-lg font-semibold mt-1">
                            {booking.quantity}
                          </p>

                        </div>


                        {/* Total */}

                        <div className="min-w-0">

                          <p className="text-[10px] sm:text-xs text-gray-500">
                            Total Paid
                          </p>

                          <p className="text-base sm:text-lg font-semibold mt-1 truncate">
                            ₹
                            {Number(
                              booking.totalAmount ||
                                0
                            ).toLocaleString(
                              "en-IN"
                            )}
                          </p>

                        </div>


                        {/* Booking Date */}

                        <div className="min-w-0">

                          <p className="text-[10px] sm:text-xs text-gray-500">
                            Booked On
                          </p>

                          <p className="text-xs sm:text-sm font-medium mt-1">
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

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        <div className="min-w-0">

                          <p className="text-xs text-gray-500">
                            Payment Status
                          </p>

                          <p className="text-sm font-semibold text-green-400 mt-1">
                            ✓ Payment Successful
                          </p>

                        </div>


                        <div className="sm:text-right min-w-0">

                          <p className="text-xs text-gray-500">
                            Booking ID
                          </p>

                          <p
                            className="text-xs text-gray-400 mt-1 break-all sm:max-w-[160px] sm:ml-auto"
                            title={booking._id}
                          >
                            {booking._id}
                          </p>

                        </div>

                      </div>

                    </div>


                    {/* ========================================
                        Actions
                    ======================================== */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">

                      {/* View Event */}

                      {event?._id && (
                        <Link
                          to={`/events/${event._id}`}
                          className="w-full text-center py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition"
                        >
                          View Event
                        </Link>
                      )}


                      {/* View Ticket */}

                      <Link
                        to={`/my-bookings/${booking._id}`}
                        className="w-full text-center py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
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