import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { createOrganizerEvent } from "../services/organizerService"

function CreateEvent() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "Technology",
    venue: "",
    city: "",
    date: "",
    time: "",
    ticketPrice: "",
    totalTickets: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // ========================================
  // Handle Input
  // ========================================

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  // ========================================
  // Submit Event
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)
      setError("")

      const eventData = {
        ...formData,
        ticketPrice: Number(formData.ticketPrice),
        totalTickets: Number(formData.totalTickets),
      }

      await createOrganizerEvent(eventData)

      navigate("/organizer/dashboard")

    } catch (error) {
      console.error(
        "Failed to create event:",
        error
      )

      setError(
        error.response?.data?.message ||
          "Failed to create event."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">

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
            Create Event
          </h1>

          <p className="text-gray-400 mt-4">
            Add your event details and publish it on EventX.
          </p>

        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
        >

          {/* Event Information */}

          <h2 className="text-xl font-semibold">
            Event Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-6">

            {/* Title */}

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Event Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Tech Conference Pune 2026"
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

            </div>

            {/* Description */}

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your event..."
                rows="5"
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30 resize-none"
              />

            </div>

            {/* Image */}

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Event Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/event-image.jpg"
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

              <p className="text-xs text-gray-500 mt-2">
                Use a direct image URL.
              </p>

            </div>

            {/* Category */}

            <div>

              <label className="text-sm text-gray-400">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl bg-[#151515] border border-white/10 text-white outline-none"
              >
                <option value="Music">
                  Music
                </option>

                <option value="Comedy">
                  Comedy
                </option>

                <option value="Sports">
                  Sports
                </option>

                <option value="Technology">
                  Technology
                </option>

                <option value="Workshop">
                  Workshop
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

            </div>

            {/* Venue */}

            <div>

              <label className="text-sm text-gray-400">
                Venue
              </label>

              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="Pune International Exhibition Center"
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

            </div>

            {/* City */}

            <div>

              <label className="text-sm text-gray-400">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Pune"
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

            </div>

            {/* Date */}

            <div>

              <label className="text-sm text-gray-400">
                Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

            </div>

            {/* Time */}

            <div>

              <label className="text-sm text-gray-400">
                Time
              </label>

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
              />

            </div>

          </div>

          {/* Ticket Information */}

          <div className="border-t border-white/10 mt-10 pt-8">

            <h2 className="text-xl font-semibold">
              Ticket Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mt-6">

              {/* Price */}

              <div>

                <label className="text-sm text-gray-400">
                  Ticket Price (₹)
                </label>

                <input
                  type="number"
                  name="ticketPrice"
                  value={formData.ticketPrice}
                  onChange={handleChange}
                  placeholder="799"
                  min="0"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
                />

              </div>

              {/* Total Tickets */}

              <div>

                <label className="text-sm text-gray-400">
                  Total Tickets
                </label>

                <input
                  type="number"
                  name="totalTickets"
                  value={formData.totalTickets}
                  onChange={handleChange}
                  placeholder="500"
                  min="1"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-white/30"
                />

              </div>

            </div>

          </div>

          {/* Error */}

          {error && (
            <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 p-4">

              <p className="text-sm text-red-400">
                {error}
              </p>

            </div>
          )}

          {/* Submit */}

          <div className="flex flex-col sm:flex-row gap-3 mt-10">

            <Link
              to="/organizer/dashboard"
              className="flex-1 text-center py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50"
            >
              {loading
                ? "Creating Event..."
                : "Create Event"}
            </button>

          </div>

        </form>

      </main>

    </div>
  )
}

export default CreateEvent