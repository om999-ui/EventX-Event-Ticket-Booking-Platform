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

        const data = await getEventById(id)

        setEvent(data.event)
      } catch (err) {
        console.error("Failed to fetch event:", err)

        setError("Unable to load this event.")
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        <p className="text-gray-400">
          Loading event...
        </p>
      </div>
    )
  }

  // Error
  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Event not found
          </h1>

          <p className="text-gray-400 mt-3">
            {error || "This event does not exist."}
          </p>

          <Link
            to="/events"
            className="inline-block mt-6 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Back to Events
          </Link>

        </div>

      </div>
    )
  }

  const formattedDate = new Date(event.date).toLocaleDateString(
    "en-IN",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  )

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      {/* Main */}
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Back */}
        <Link
          to="/events"
          className="inline-flex items-center text-gray-400 hover:text-white transition mb-10"
        >
          ← Back to Events
        </Link>

        {/* Event layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Image */}
          <div className="relative">

            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white/5 border border-white/10">

              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
                }}
              />

            </div>

          </div>

          {/* Event information */}
          <div>

            {/* Category */}
            <p className="text-sm uppercase tracking-[0.35em] text-gray-500">
              {event.category}
            </p>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
              {event.title}
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed mt-6">
              {event.description}
            </p>

            {/* Details */}
            <div className="mt-10 space-y-6">

              {/* Venue */}
              <div>
                <p className="text-sm text-gray-500">
                  Venue
                </p>

                <p className="text-lg font-medium mt-1">
                  {event.venue}
                </p>
              </div>

              {/* Location */}
              <div>
                <p className="text-sm text-gray-500">
                  Location
                </p>

                <p className="text-lg font-medium mt-1">
                  {event.city}
                </p>
              </div>

              {/* Date */}
              <div>
                <p className="text-sm text-gray-500">
                  Date
                </p>

                <p className="text-lg font-medium mt-1">
                  {formattedDate}
                </p>
              </div>

              {/* Time */}
              <div>
                <p className="text-sm text-gray-500">
                  Time
                </p>

                <p className="text-lg font-medium mt-1">
                  {event.time}
                </p>
              </div>

            </div>

            {/* Booking card */}
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Starting from
                  </p>

                  <p className="text-3xl font-bold mt-1">
                    ₹{event.ticketPrice}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-gray-500">
                    Tickets available
                  </p>

                  <p className="text-lg font-semibold mt-1">
                    {event.availableTickets}
                  </p>

                </div>

              </div>

              {/* Book button */}
              <Link
                to={`/events/${event._id}/book`}
                className="block text-center w-full mt-6 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
              >
                Book Tickets
              </Link>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default EventDetail