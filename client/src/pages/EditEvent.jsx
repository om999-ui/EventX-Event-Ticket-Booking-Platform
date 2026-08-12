import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  getOrganizerEvents,
  updateOrganizerEvent,
} from "../services/organizerService"

function EditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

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

  // ========================================
  // Load Event
  // ========================================

  useEffect(() => {
    const loadEvent = async () => {
      try {
        setLoading(true)

        const data = await getOrganizerEvents()

        const event = data.events?.find(
          (item) => item._id === id
        )

        if (!event) {
          setError("Event not found.")
          return
        }

        setFormData({
          title: event.title || "",
          description: event.description || "",
          image: event.image || "",
          category: event.category || "Technology",
          venue: event.venue || "",
          city: event.city || "",
          date: event.date
            ? new Date(event.date)
                .toISOString()
                .split("T")[0]
            : "",
          time: event.time || "",
          ticketPrice: event.ticketPrice ?? "",
          totalTickets: event.totalTickets ?? "",
        })
      } catch (error) {
        console.error(
          "Failed to load event:",
          error
        )

        setError(
          error.response?.data?.message ||
            "Failed to load event."
        )
      } finally {
        setLoading(false)
      }
    }

    loadEvent()
  }, [id])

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
  // Submit
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setError("")

      await updateOrganizerEvent(id, {
        ...formData,
        ticketPrice: Number(formData.ticketPrice),
        totalTickets: Number(formData.totalTickets),
      })

      navigate("/organizer/dashboard")
    } catch (error) {
      console.error(
        "Failed to update event:",
        error
      )

      setError(
        error.response?.data?.message ||
          "Failed to update event."
      )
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
        <p className="text-gray-400">
          Loading event...
        </p>
      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error && !formData.title) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Unable to load event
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
  // Edit Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">

        <Link
          to="/organizer/dashboard"
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to Dashboard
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
          className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
        >

          {/* Event Information */}

          <h2 className="text-xl font-semibold">
            Event Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-6">

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Event Title
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none resize-none"
              />

            </div>

            <div className="md:col-span-2">

              <label className="text-sm text-gray-400">
                Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

            <div>

              <label className="text-sm text-gray-400">
                Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full mt-2 px-4 py-3 rounded-xl bg-[#151515] border border-white/10 outline-none"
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

            <div>

              <label className="text-sm text-gray-400">
                Venue
              </label>

              <input
                type="text"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

            <div>

              <label className="text-sm text-gray-400">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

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
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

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
                className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
              />

            </div>

          </div>

          {/* Ticket Information */}

          <div className="border-t border-white/10 mt-10 pt-8">

            <h2 className="text-xl font-semibold">
              Ticket Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mt-6">

              <div>

                <label className="text-sm text-gray-400">
                  Ticket Price (₹)
                </label>

                <input
                  type="number"
                  name="ticketPrice"
                  value={formData.ticketPrice}
                  onChange={handleChange}
                  min="0"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
                />

              </div>

              <div>

                <label className="text-sm text-gray-400">
                  Total Tickets
                </label>

                <input
                  type="number"
                  name="totalTickets"
                  value={formData.totalTickets}
                  onChange={handleChange}
                  min="1"
                  required
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/30 border border-white/10 outline-none"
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

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-3 mt-10">

            <Link
              to="/organizer/dashboard"
              className="flex-1 text-center py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50"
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

export default EditEvent