import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { QRCodeCanvas } from "qrcode.react"
import { getMyBookings } from "../services/bookingService"

function Ticket() {
  const { bookingId } = useParams()

  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true)

        const data = await getMyBookings()

        const foundBooking = data.bookings?.find(
          (item) => item._id === bookingId
        )

        if (!foundBooking) {
          setError("Ticket not found.")
          return
        }

        setBooking(foundBooking)

      } catch (error) {
        console.error(
          "Failed to load ticket:",
          error
        )

        setError(
          error.response?.data?.message ||
            "Unable to load ticket."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchBooking()
  }, [bookingId])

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

        <p className="text-gray-400">
          Loading your ticket...
        </p>

      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-5xl mb-5">
            🎟️
          </div>

          <h1 className="text-3xl font-bold">
            Ticket not found
          </h1>

          <p className="text-gray-400 mt-3">
            {error ||
              "We couldn't find this ticket."}
          </p>

          <Link
            to="/my-bookings"
            className="inline-block mt-7 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Back to My Bookings
          </Link>

        </div>

      </div>
    )
  }

  const event = booking.event

  // ========================================
  // QR Data
  // ========================================

  const qrData = JSON.stringify({
    bookingId: booking._id,
    eventId: event?._id,
    event: event?.title,
    quantity: booking.quantity,
    status: booking.status,
  })

  // ========================================
  // Ticket
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-6 pt-32 pb-20">

        {/* Back */}

        <Link
          to="/my-bookings"
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to My Bookings
        </Link>

        {/* Heading */}

        <div className="mt-10 text-center">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Digital Ticket
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Your EventX Ticket
          </h1>

        </div>

        {/* Ticket */}

        <div className="mt-12 rounded-3xl overflow-hidden bg-white text-black shadow-2xl">

          {/* Ticket Header */}

          <div className="p-8 md:p-10 border-b border-gray-200">

            <div className="flex items-start justify-between gap-6">

              <div>

                <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                  EventX
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mt-3">
                  {event?.title}
                </h2>

                <p className="text-gray-500 mt-2">
                  {event?.category}
                </p>

              </div>

              <div className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                CONFIRMED
              </div>

            </div>

          </div>

          {/* Ticket Body */}

          <div className="p-8 md:p-10">

            <div className="grid md:grid-cols-2 gap-10">

              {/* Event Information */}

              <div className="space-y-6">

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Date
                  </p>

                  <p className="font-semibold mt-1">
                    {formatDate(event?.date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Time
                  </p>

                  <p className="font-semibold mt-1">
                    {event?.time}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Venue
                  </p>

                  <p className="font-semibold mt-1">
                    {event?.venue}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-400">
                    Location
                  </p>

                  <p className="font-semibold mt-1">
                    {event?.city}
                  </p>
                </div>

              </div>

              {/* QR Code */}

              <div className="flex flex-col items-center justify-center">

                <div className="p-4 border border-gray-200 rounded-2xl">

                  <QRCodeCanvas
                    value={qrData}
                    size={180}
                    level="H"
                  />

                </div>

                <p className="text-xs text-gray-400 mt-4 text-center">
                  Scan this QR code at the event entrance
                </p>

              </div>

            </div>

            {/* Divider */}

            <div className="border-t border-dashed border-gray-300 my-8" />

            {/* Booking Information */}

            <div className="grid sm:grid-cols-3 gap-6">

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Booking ID
                </p>

                <p className="font-semibold text-sm mt-1 break-all">
                  {booking._id}
                </p>

              </div>

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Tickets
                </p>

                <p className="font-semibold mt-1">
                  {booking.quantity}
                </p>

              </div>

              <div>

                <p className="text-xs uppercase tracking-wider text-gray-400">
                  Total Paid
                </p>

                <p className="font-semibold mt-1">
                  ₹{booking.totalAmount}
                </p>

              </div>

            </div>

          </div>

          {/* Ticket Footer */}

          <div className="bg-gray-50 p-6 text-center">

            <p className="text-sm text-gray-500">
              Please keep this ticket ready when entering the event.
            </p>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Ticket