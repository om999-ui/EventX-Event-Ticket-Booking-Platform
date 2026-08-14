import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getEventById } from "../services/eventService"

function EventDetail() {
  const { id } = useParams()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)
        setError("")

        const data = await getEventById(id)

        setEvent(data.event)
      } catch (err) {
        console.error("Failed to fetch event:", err)

        setError(
          err.response?.data?.message ||
            "Unable to load this event."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">
        <div className="text-center">

          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5">
            Loading event...
          </p>

        </div>
      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center max-w-md">

          <div className="text-5xl mb-5">
            🎟️
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold">
            Event not found
          </h1>

          <p className="text-gray-400 mt-3 leading-relaxed">
            {error || "This event does not exist."}
          </p>

          <Link
            to="/events"
            className="inline-flex items-center justify-center mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            ← Back to Events
          </Link>

        </div>

      </div>
    )
  }

  // ========================================
  // Format Date
  // ========================================

  const formattedDate = event.date
    ? new Date(event.date).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "Date not available"

  // ========================================
  // Event Detail Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">

        {/* ========================================
            Back Button
        ======================================== */}

        <Link
          to="/events"
          className="inline-flex items-center text-sm sm:text-base text-gray-400 hover:text-white transition mb-7 sm:mb-10"
        >
          ← Back to Events
        </Link>


        {/* ========================================
            Event Layout
        ======================================== */}

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">


          {/* ========================================
              Event Image
          ======================================== */}

          <div className="relative">

            <div className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-white/5 border border-white/10">

              <img
                src={
                  event.image ||
                  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                }
                alt={event.title}
                loading="eager"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                }}
              />

            </div>

          </div>


          {/* ========================================
              Event Information
          ======================================== */}

          <div>

            {/* Category */}

            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-gray-500">
              {event.category}
            </p>


            {/* Title */}

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mt-3 sm:mt-4 leading-tight">
              {event.title}
            </h1>


            {/* Description */}

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed mt-5 sm:mt-6">
              {event.description}
            </p>


            {/* ========================================
                Event Details
            ======================================== */}

            <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 gap-6">

              {/* Venue */}

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Venue
                </p>

                <p className="text-base sm:text-lg font-medium mt-2">
                  {event.venue || "Venue not available"}
                </p>

              </div>


              {/* Location */}

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Location
                </p>

                <p className="text-base sm:text-lg font-medium mt-2">
                  {event.city || "Location not available"}
                </p>

              </div>


              {/* Date */}

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Date
                </p>

                <p className="text-base sm:text-lg font-medium mt-2">
                  {formattedDate}
                </p>

              </div>


              {/* Time */}

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Time
                </p>

                <p className="text-base sm:text-lg font-medium mt-2">
                  {event.time || "Time not available"}
                </p>

              </div>

            </div>


            {/* ========================================
                Booking Card
            ======================================== */}

            <div className="mt-8 sm:mt-10 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">

              {/* Price + Tickets */}

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">

                {/* Price */}

                <div>

                  <p className="text-sm text-gray-500">
                    Starting from
                  </p>

                  <p className="text-2xl sm:text-3xl font-bold mt-1">
                    ₹
                    {Number(
                      event.ticketPrice || 0
                    ).toLocaleString("en-IN")}
                  </p>

                </div>


                {/* Tickets */}

                <div className="sm:text-right">

                  <p className="text-sm text-gray-500">
                    Tickets available
                  </p>

                  <p
                    className={`text-lg font-semibold mt-1 ${
                      event.availableTickets <= 0
                        ? "text-red-400"
                        : event.availableTickets <= 10
                        ? "text-yellow-400"
                        : "text-white"
                    }`}
                  >
                    {event.availableTickets > 0
                      ? event.availableTickets
                      : "Sold out"}
                  </p>

                </div>

              </div>


              {/* Booking Button */}

              {event.availableTickets > 0 ? (

                <Link
                  to={`/events/${event._id}/book`}
                  className="flex items-center justify-center w-full mt-6 py-3.5 sm:py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition active:scale-[0.98]"
                >
                  Book Tickets →
                </Link>

              ) : (

                <button
                  type="button"
                  disabled
                  className="w-full mt-6 py-3.5 sm:py-4 rounded-xl bg-white/10 text-gray-500 font-semibold cursor-not-allowed"
                >
                  Sold Out
                </button>

              )}


              {/* Secure Payment */}

              <p className="text-xs text-gray-500 text-center mt-4">
                🔒 Secure booking and payment
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default EventDetail