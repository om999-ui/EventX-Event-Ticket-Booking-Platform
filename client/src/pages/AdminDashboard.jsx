import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  getPendingEvents,
  getAllAdminEvents,
  approveEvent,
  rejectEvent,
} from "../services/adminService"

function AdminDashboard() {
  const [pendingEvents, setPendingEvents] = useState([])
  const [allEvents, setAllEvents] = useState([])

  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(null)
  const [error, setError] = useState("")

  // ========================================
  // Load Admin Data
  // ========================================

  const fetchAdminData = async () => {
    try {
      setLoading(true)
      setError("")

      const [pendingData, allData] =
        await Promise.all([
          getPendingEvents(),
          getAllAdminEvents(),
        ])

      setPendingEvents(
        pendingData.events || []
      )

      setAllEvents(
        allData.events || []
      )
    } catch (error) {
      console.error(
        "Failed to load admin dashboard:",
        error
      )

      setError(
        error.response?.data?.message ||
          "Failed to load admin dashboard."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAdminData()
  }, [])

  // ========================================
  // Approve Event
  // ========================================

  const handleApprove = async (eventId) => {
    try {
      setActionLoading(eventId)

      await approveEvent(eventId)

      await fetchAdminData()
    } catch (error) {
      console.error(
        "Failed to approve event:",
        error
      )

      alert(
        error.response?.data?.message ||
          "Failed to approve event."
      )
    } finally {
      setActionLoading(null)
    }
  }

  // ========================================
  // Reject Event
  // ========================================

  const handleReject = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to reject this event?"
    )

    if (!confirmed) {
      return
    }

    try {
      setActionLoading(eventId)

      await rejectEvent(eventId)

      await fetchAdminData()
    } catch (error) {
      console.error(
        "Failed to reject event:",
        error
      )

      alert(
        error.response?.data?.message ||
          "Failed to reject event."
      )
    } finally {
      setActionLoading(null)
    }
  }

  // ========================================
  // Statistics
  // ========================================

  const totalEvents = allEvents.length

  const approvedEvents = allEvents.filter(
    (event) =>
      event.status === "approved"
  ).length

  const rejectedEvents = allEvents.filter(
    (event) =>
      event.status === "rejected"
  ).length

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5">
            Loading admin dashboard...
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
            Unable to load dashboard
          </h1>

          <p className="text-gray-400 mt-3">
            {error}
          </p>

          <button
            onClick={fetchAdminData}
            className="mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Try Again
          </button>

        </div>

      </div>
    )
  }

  // ========================================
  // Dashboard
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-20">

        {/* Header */}

        <div>

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Administration
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Admin Dashboard
          </h1>

          <p className="text-gray-400 mt-4">
            Review and manage EventX events.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <p className="text-sm text-gray-500">
              Total Events
            </p>

            <p className="text-3xl font-bold mt-3">
              {totalEvents}
            </p>

          </div>

          <div className="rounded-2xl border border-yellow-500/10 bg-yellow-500/5 p-6">

            <p className="text-sm text-gray-500">
              Pending
            </p>

            <p className="text-3xl font-bold mt-3 text-yellow-400">
              {pendingEvents.length}
            </p>

          </div>

          <div className="rounded-2xl border border-green-500/10 bg-green-500/5 p-6">

            <p className="text-sm text-gray-500">
              Approved
            </p>

            <p className="text-3xl font-bold mt-3 text-green-400">
              {approvedEvents}
            </p>

          </div>

          <div className="rounded-2xl border border-red-500/10 bg-red-500/5 p-6">

            <p className="text-sm text-gray-500">
              Rejected
            </p>

            <p className="text-3xl font-bold mt-3 text-red-400">
              {rejectedEvents}
            </p>

          </div>

        </div>

        {/* Pending Events */}

        <section className="mt-14">

          <div className="mb-6">

            <h2 className="text-2xl font-semibold">
              Pending Approval
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Review events submitted by organizers.
            </p>

          </div>

          {pendingEvents.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-14 text-center">

              <div className="text-5xl mb-5">
                ✅
              </div>

              <h3 className="text-xl font-semibold">
                All caught up
              </h3>

              <p className="text-gray-400 mt-2">
                There are no events waiting for approval.
              </p>

            </div>
          )}

          {pendingEvents.length > 0 && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

              {pendingEvents.map((event) => (

                <div
                  key={event._id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                >

                  {/* Image */}

                  <div className="relative h-52">

                    <img
                      src={
                        event.image ||
                        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"
                      }
                      alt={event.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"
                      }}
                    />

                    <div className="absolute top-4 right-4">

                      <span className="px-3 py-1.5 rounded-full bg-yellow-500/15 text-yellow-400 text-xs font-semibold">
                        PENDING
                      </span>

                    </div>

                  </div>

                  {/* Content */}

                  <div className="p-6">

                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      {event.category}
                    </p>

                    <h3 className="text-xl font-semibold mt-2">
                      {event.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-3 line-clamp-3">
                      {event.description}
                    </p>

                    {/* Organizer */}

                    <div className="mt-5 rounded-xl bg-black/20 border border-white/5 p-4">

                      <p className="text-xs text-gray-500">
                        Organizer
                      </p>

                      <p className="text-sm font-medium mt-1">
                        {event.organizer?.name ||
                          "Unknown"}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {event.organizer?.email ||
                          ""}
                      </p>

                    </div>

                    {/* Event Details */}

                    <div className="mt-5 space-y-2 text-sm text-gray-400">

                      <p>
                        📍 {event.venue}, {event.city}
                      </p>

                      <p>
                        📅{" "}
                        {new Date(
                          event.date
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )}
                      </p>

                      <p>
                        🎟️ ₹{event.ticketPrice} ·{" "}
                        {event.totalTickets} tickets
                      </p>

                    </div>

                    {/* Actions */}

                    <div className="grid grid-cols-2 gap-3 mt-6">

                      <button
                        onClick={() =>
                          handleReject(event._id)
                        }
                        disabled={
                          actionLoading ===
                          event._id
                        }
                        className="py-3 rounded-xl border border-red-500/20 text-red-400 font-semibold hover:bg-red-500/10 transition disabled:opacity-50"
                      >
                        {actionLoading === event._id
                          ? "Processing..."
                          : "Reject"}
                      </button>

                      <button
                        onClick={() =>
                          handleApprove(event._id)
                        }
                        disabled={
                          actionLoading ===
                          event._id
                        }
                        className="py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50"
                      >
                        {actionLoading === event._id
                          ? "Processing..."
                          : "Approve"}
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>

        {/* All Events */}

        <section className="mt-16">

          <div className="mb-6">

            <h2 className="text-2xl font-semibold">
              All Events
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Overview of all events on EventX.
            </p>

          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

            {allEvents.length === 0 ? (

              <div className="p-12 text-center text-gray-400">
                No events found.
              </div>

            ) : (

              <div className="overflow-x-auto">

                <table className="w-full text-left">

                  <thead className="border-b border-white/10">

                    <tr className="text-xs uppercase tracking-wider text-gray-500">

                      <th className="px-6 py-4">
                        Event
                      </th>

                      <th className="px-6 py-4">
                        Organizer
                      </th>

                      <th className="px-6 py-4">
                        Category
                      </th>

                      <th className="px-6 py-4">
                        Status
                      </th>

                      <th className="px-6 py-4">
                        Tickets
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    {allEvents.map((event) => (

                      <tr
                        key={event._id}
                        className="border-b border-white/5 last:border-b-0"
                      >

                        <td className="px-6 py-5">

                          <p className="font-medium">
                            {event.title}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {event.city}
                          </p>

                        </td>

                        <td className="px-6 py-5">

                          <p className="text-sm">
                            {event.organizer?.name ||
                              "Unknown"}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {event.organizer?.email ||
                              ""}
                          </p>

                        </td>

                        <td className="px-6 py-5 text-sm text-gray-400">
                          {event.category}
                        </td>

                        <td className="px-6 py-5">

                          <span
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                              event.status ===
                              "approved"
                                ? "bg-green-500/15 text-green-400"
                                : event.status ===
                                    "rejected"
                                  ? "bg-red-500/15 text-red-400"
                                  : "bg-yellow-500/15 text-yellow-400"
                            }`}
                          >
                            {event.status}
                          </span>

                        </td>

                        <td className="px-6 py-5 text-sm">
                          {event.totalTickets -
                            event.availableTickets}{" "}
                          / {event.totalTickets}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </section>

      </main>

    </div>
  )
}

export default AdminDashboard