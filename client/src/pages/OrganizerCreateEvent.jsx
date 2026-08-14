import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { createOrganizerEvent } from "../services/organizerService"
import { useToast } from "../context/ToastContext"

function OrganizerCreateEvent() {
  const navigate = useNavigate()
  const { showToast } = useToast()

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

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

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

    if (Number(formData.ticketPrice) < 0) {
      setError("Ticket price cannot be negative.")
      return
    }

    if (Number(formData.totalTickets) < 1) {
      setError("Total tickets must be at least 1.")
      return
    }

    try {
      setLoading(true)

      await createOrganizerEvent({
        ...formData,
        ticketPrice: Number(formData.ticketPrice),
        totalTickets: Number(formData.totalTickets),
      })

      showToast(
        "Event created successfully! It has been submitted for admin approval.",
        "success"
      )

      navigate("/organizer/dashboard")
    } catch (error) {
      console.error("Failed to create event:", error)

      const message =
        error.response?.data?.message ||
        "Failed to create event. Please try again."

      setError(message)

      showToast(message, "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-12 sm:pb-20">

        {/* Back */}

        <Link
          to="/organizer/dashboard"
          className="inline-flex items-center text-sm sm:text-base text-gray-400 hover:text-white transition"
        >
          ← Back to Dashboard
        </Link>


        {/* Header */}

        <div className="mt-8 sm:mt-10">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Organizer
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3">
            Create Event
          </h1>

          <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed">
            Create your event and submit it for admin approval.
          </p>

        </div>


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-6 md:p-8"
        >

          {/* Error */}

          {error && (
            <div className="mb-6 sm:mb-8 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-red-400 text-sm leading-relaxed">
                {error}
              </p>
            </div>
          )}


          {/* Event Information */}

          <section>

            <h2 className="text-lg sm:text-xl font-semibold">
              Event Information
            </h2>

            <div className="mt-5 sm:mt-6 space-y-5">

              {/* Title */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Title *
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Pune Tech Conference 2026"
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>


              {/* Description */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Description *
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Describe your event..."
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 resize-none text-sm sm:text-base"
                />

              </div>


              {/* Category */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Category *
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                >
                  <option value="Music">Music</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Sports">Sports</option>
                  <option value="Technology">Technology</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Other">Other</option>
                </select>

              </div>


              {/* Image */}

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
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Optional. Use a publicly accessible image URL.
                </p>


                {/* Image Preview */}

                {formData.image && (
                  <div className="mt-4 rounded-xl overflow-hidden border border-white/10 bg-black">

                    <img
                      src={formData.image}
                      alt="Event preview"
                      className="w-full h-40 sm:h-48 object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none"
                      }}
                    />

                  </div>
                )}

              </div>

            </div>

          </section>


          {/* Location */}

          <section className="border-t border-white/10 mt-8 sm:mt-10 pt-7 sm:pt-8">

            <h2 className="text-lg sm:text-xl font-semibold">
              Location
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 sm:mt-6">

              {/* Venue */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Venue *
                </label>

                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="e.g. Balewadi Stadium"
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>


              {/* City */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  City *
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Pune"
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>

            </div>

          </section>


          {/* Date & Time */}

          <section className="border-t border-white/10 mt-8 sm:mt-10 pt-7 sm:pt-8">

            <h2 className="text-lg sm:text-xl font-semibold">
              Date & Time
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 sm:mt-6">

              {/* Date */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Date *
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>


              {/* Time */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Event Time *
                </label>

                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>

            </div>

          </section>


          {/* Ticket Information */}

          <section className="border-t border-white/10 mt-8 sm:mt-10 pt-7 sm:pt-8">

            <h2 className="text-lg sm:text-xl font-semibold">
              Ticket Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 sm:mt-6">

              {/* Price */}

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
                  placeholder="500"
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>


              {/* Tickets */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Total Tickets *
                </label>

                <input
                  type="number"
                  name="totalTickets"
                  value={formData.totalTickets}
                  onChange={handleChange}
                  min="1"
                  placeholder="100"
                  className="w-full px-4 py-3.5 sm:py-3 rounded-xl bg-black/40 border border-white/10 outline-none focus:border-white/30 text-sm sm:text-base"
                />

              </div>

            </div>

          </section>


          {/* Approval Notice */}

          <div className="mt-8 sm:mt-10 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">

            <p className="text-sm text-yellow-400 leading-relaxed">
              Your event will be submitted for admin approval.
              It will become visible to users only after it is approved.
            </p>

          </div>


          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6 sm:mt-8">

            <Link
              to="/organizer/dashboard"
              className="flex-1 text-center py-3.5 sm:py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3.5 sm:py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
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

export default OrganizerCreateEvent