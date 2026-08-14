import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  getOrganizerEvents,
  updateOrganizerEvent,
} from "../services/organizerService"
import { useToast } from "../context/ToastContext"

function OrganizerEditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "Music",
    venue: "",
    city: "",
    date: "",
    time: "",
    ticketPrice: "",
    totalTickets: "",
  })

  const [ticketsSold, setTicketsSold] = useState(0)

  // ========================================
  // Load Event
  // ========================================

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)
        setError("")

        const data = await getOrganizerEvents()

        const event = data.events?.find(
          (item) => item._id === id
        )

        if (!event) {
          setError(
            "Event not found or you do not have permission to edit it."
          )
          return
        }

        const sold =
          event.totalTickets -
          event.availableTickets

        setTicketsSold(sold)

        setFormData({
          title: event.title || "",
          description: event.description || "",
          image: event.image || "",
          category: event.category || "Music",
          venue: event.venue || "",
          city: event.city || "",
          date: event.date
            ? new Date(event.date)
                .toISOString()
                .split("T")[0]
            : "",
          time: event.time || "",
          ticketPrice:
            event.ticketPrice !== undefined
              ? String(event.ticketPrice)
              : "",
          totalTickets:
            event.totalTickets !== undefined
              ? String(event.totalTickets)
              : "",
        })
      } catch (error) {
        console.error(
          "Failed to load event:",
          error
        )

        const message =
          error.response?.data?.message ||
          "Failed to load event."

        setError(message)

        showToast(message, "error")
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  // ========================================
  // Handle Change
  // ========================================

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  // ========================================
  // Submit
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    if (
      !formData.title ||
      !formData.description ||
      !formData.venue ||
      !formData.city ||
      !formData.date ||
      !formData.time ||
      !formData.ticketPrice ||
      !formData.totalTickets
    ) {
      setError("Please fill in all required fields.")
      return
    }

    const totalTickets = Number(
      formData.totalTickets
    )

    const ticketPrice = Number(
      formData.ticketPrice
    )

    if (ticketPrice < 0) {
      setError(
        "Ticket price cannot be negative."
      )
      return
    }

    if (totalTickets < 1) {
      setError(
        "Total tickets must be at least 1."
      )
      return
    }

    if (totalTickets < ticketsSold) {
      setError(
        `Total tickets cannot be less than tickets already sold (${ticketsSold}).`
      )
      return
    }

    try {
      setSaving(true)

      await updateOrganizerEvent(id, {
        ...formData,
        ticketPrice,
        totalTickets,
      })

      showToast(
        "Event updated successfully! It has been submitted for admin approval.",
        "success"
      )

      navigate("/organizer/events")
    } catch (error) {
      console.error(
        "Failed to update event:",
        error
      )

      const message =
        error.response?.data?.message ||
        "Failed to update event. Please try again."

      setError(message)

      showToast(message, "error")
    } finally {
      setSaving(false)
    }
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
            Loading event...
          </p>

        </div>
      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error && !formData.title) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center max-w-md">

          <div className="text-5xl mb-5">
            ⚠️
          </div>

          <h1 className="text-2xl font-bold">
            Unable to load event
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

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">

        <Link
          to="/organizer/events"
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to My Events
        </Link>

        <div className="mt-10">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Organizer
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Edit Event
          </h1>

          <p className="text-gray-400 mt-4">
            Update your event information.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
        >

          {error && (
            <div className="mb-8 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-red-400 text-sm">
                {error}
              </p>
            </div>
          )}

          <section>

            <h2 className="text-xl font-semibold">
              Event Information
            </h2>

            <div className="mt-6 space-y-5">

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Event Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                >
                  <option value="Music">Music</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Sports">Sports</option>
                  <option value="Technology">
                    Technology
                  </option>
                  <option value="Workshop">Workshop</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/event-image.jpg"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

            </div>

          </section>

          <section className="border-t border-white/10 mt-10 pt-8">

            <h2 className="text-xl font-semibold">
              Location
            </h2>

            <div className="grid md:grid-cols-2 gap-5 mt-6">

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Venue *
                </label>

                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  City *
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

            </div>

          </section>

          <section className="border-t border-white/10 mt-10 pt-8">

            <h2 className="text-xl font-semibold">
              Date & Time
            </h2>

            <div className="grid md:grid-cols-2 gap-5 mt-6">

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Date *
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Time *
                </label>

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

            </div>

          </section>

          <section className="border-t border-white/10 mt-10 pt-8">

            <h2 className="text-xl font-semibold">
              Ticket Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5 mt-6">

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Ticket Price (₹) *
                </label>

                <input
                  type="number"
                  name="ticketPrice"
                  value={formData.ticketPrice}
                  onChange={handleChange}
                  min="0"
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Total Tickets *
                </label>

                <input
                  type="number"
                  name="totalTickets"
                  value={formData.totalTickets}
                  onChange={handleChange}
                  min={ticketsSold || 1}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30"
                />

              </div>

            </div>

            <p className="text-xs text-gray-500 mt-3">
              Tickets already sold: {ticketsSold}
            </p>

          </section>

          <div className="mt-10 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
            <p className="text-sm text-yellow-400">
              If you edit an approved event, it will be
              submitted for admin approval again.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">

            <Link
              to="/organizer/events"
              className="flex-1 text-center py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving
                ? "Saving Changes..."
                : "Save Changes"}
            </button>

          </div>

        </form>

      </main>

    </div>
  )
}

export default OrganizerEditEvent