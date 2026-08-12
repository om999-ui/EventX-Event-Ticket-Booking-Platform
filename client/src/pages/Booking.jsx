import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { getEventById } from "../services/eventService"
import { useAuth } from "../context/AuthContext"

function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isAuthenticated } = useAuth()

  const [event, setEvent] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const [loading, setLoading] = useState(true)
  const [bookingLoading, setBookingLoading] = useState(false)

  const [error, setError] = useState("")
  const [bookingError, setBookingError] = useState("")

  // ========================================
  // Fetch Event
  // ========================================

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)

        const data = await getEventById(id)

        setEvent(data.event)
      } catch (error) {
        console.error("Failed to fetch event:", error)

        setError(
          error.response?.data?.message ||
            "Unable to load event."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  // ========================================
  // Calculate Total
  // ========================================

  const totalAmount = event
    ? event.ticketPrice * quantity
    : 0

  // ========================================
  // Increase Quantity
  // ========================================

  const increaseQuantity = () => {
    if (
      event &&
      quantity < event.availableTickets
    ) {
      setQuantity(quantity + 1)
    }
  }

  // ========================================
  // Decrease Quantity
  // ========================================

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  // ========================================
  // Load Razorpay Checkout
  // ========================================

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      // Prevent loading the script multiple times
      if (window.Razorpay) {
        resolve(true)
        return
      }

      const script = document.createElement("script")

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js"

      script.onload = () => {
        resolve(true)
      }

      script.onerror = () => {
        resolve(false)
      }

      document.body.appendChild(script)
    })
  }

  // ========================================
  // Handle Booking / Payment
  // ========================================

  const handleBooking = async () => {
    // Check login
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    // Check event
    if (!event) {
      setBookingError("Event information is missing.")
      return
    }

    // Check tickets
    if (event.availableTickets <= 0) {
      setBookingError("No tickets are available.")
      return
    }

    if (quantity > event.availableTickets) {
      setBookingError(
        "Selected quantity is greater than available tickets."
      )
      return
    }

    try {
      setBookingLoading(true)
      setBookingError("")

      // ========================================
      // Load Razorpay
      // ========================================

      const isScriptLoaded =
        await loadRazorpayScript()

      if (!isScriptLoaded) {
        setBookingError(
          "Razorpay failed to load. Please check your internet connection."
        )
        return
      }

      // ========================================
      // Get JWT Token
      // ========================================

      const token = localStorage.getItem("token")

      if (!token) {
        navigate("/login")
        return
      }

      // ========================================
      // Create Razorpay Order
      // ========================================

      const response = await fetch(
        "http://localhost:5000/api/payments/create-order",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            eventId: event._id,
            quantity,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to create payment order"
        )
      }

      const order = data.order

      // ========================================
      // Razorpay Checkout Options
      // ========================================

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: order.amount,

        currency: order.currency,

        name: "EventX",

        description: event.title,

        order_id: order.id,

        handler: async function (paymentResponse) {
          try {
            setBookingLoading(true)
            setBookingError("")

            console.log(
              "Payment successful:",
              paymentResponse
            )

            // ========================================
            // Verify Payment
            // ========================================

            const verifyResponse = await fetch(
              "http://localhost:5000/api/payments/verify",
              {
                method: "POST",

                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },

                body: JSON.stringify({
                  eventId: event._id,

                  quantity,

                  razorpay_order_id:
                    paymentResponse.razorpay_order_id,

                  razorpay_payment_id:
                    paymentResponse.razorpay_payment_id,

                  razorpay_signature:
                    paymentResponse.razorpay_signature,
                }),
              }
            )

            const verifyData =
              await verifyResponse.json()

            if (
              !verifyResponse.ok ||
              !verifyData.success
            ) {
              throw new Error(
                verifyData.message ||
                  "Payment verification failed"
              )
            }

            console.log(
              "Payment verified successfully:",
              verifyData
            )

            // ========================================
            // Booking Confirmed
            // ========================================

            navigate("/my-bookings")

          } catch (error) {
            console.error(
              "Payment verification error:",
              error
            )

            setBookingError(
              error.message ||
                "Payment was successful but verification failed."
            )
          } finally {
            setBookingLoading(false)
          }
        },

        prefill: {
          name: "",
          email: "",
        },

        theme: {
          color: "#000000",
        },

        modal: {
          ondismiss: function () {
            setBookingLoading(false)
          },
        },
      }

      // ========================================
      // Open Razorpay
      // ========================================

      const razorpay =
        new window.Razorpay(options)

      razorpay.on(
        "payment.failed",
        function (response) {
          console.error(
            "Payment failed:",
            response.error
          )

          setBookingError(
            response.error?.description ||
              "Payment failed. Please try again."
          )

          setBookingLoading(false)
        }
      )

      razorpay.open()

    } catch (error) {
      console.error(
        "Payment initialization error:",
        error
      )

      setBookingError(
        error.message ||
          "Unable to start payment."
      )

      setBookingLoading(false)
    }
  }

  // ========================================
  // Loading
  // ========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        <p className="text-gray-400">
          Loading booking...
        </p>
      </div>
    )
  }

  // ========================================
  // Error
  // ========================================

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            Event not found
          </h1>

          <p className="text-gray-400 mt-3">
            {error ||
              "This event does not exist."}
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

  // ========================================
  // Booking Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">

        {/* Back */}

        <Link
          to={`/events/${event._id}`}
          className="text-gray-400 hover:text-white transition"
        >
          ← Back to Event
        </Link>

        {/* Heading */}

        <div className="mt-10">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Booking
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Book Your Tickets
          </h1>

          <p className="text-gray-400 mt-4">
            Secure your tickets with Razorpay.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-10 mt-12">

          {/* ========================================
              Event Summary
          ======================================== */}

          <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">

            <img
              src={event.image}
              alt={event.title}
              className="w-full h-72 object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
              }}
            />

            <div className="p-6">

              <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                {event.category}
              </p>

              <h2 className="text-2xl font-bold mt-3">
                {event.title}
              </h2>

              <div className="mt-5 space-y-3 text-gray-400">

                <p>
                  📍 {event.city}
                </p>

                <p>
                  🏢 {event.venue}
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
                  🕐 {event.time}
                </p>

              </div>

            </div>

          </div>

          {/* ========================================
              Booking Summary
          ======================================== */}

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

            <h2 className="text-2xl font-semibold">
              Select Tickets
            </h2>

            <p className="text-gray-400 mt-2">
              Choose how many tickets you want to purchase.
            </p>

            {/* Ticket Price */}

            <div className="mt-8 flex items-center justify-between">

              <span className="text-gray-400">
                Price per ticket
              </span>

              <span className="text-xl font-semibold">
                ₹{event.ticketPrice}
              </span>

            </div>

            {/* Quantity */}

            <div className="mt-8">

              <p className="text-sm text-gray-400 mb-3">
                Number of tickets
              </p>

              <div className="flex items-center justify-between border border-white/10 rounded-xl p-2">

                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 transition disabled:opacity-30"
                >
                  −
                </button>

                <span className="text-xl font-semibold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={
                    quantity >=
                    event.availableTickets
                  }
                  className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 transition disabled:opacity-30"
                >
                  +
                </button>

              </div>

              <p className="text-xs text-gray-500 mt-3">
                {event.availableTickets} tickets currently available
              </p>

            </div>

            {/* Total */}

            <div className="border-t border-white/10 mt-8 pt-6">

              <div className="flex items-center justify-between">

                <span className="text-gray-400">
                  Total
                </span>

                <span className="text-3xl font-bold">
                  ₹{totalAmount}
                </span>

              </div>

            </div>

            {/* Payment Info */}

            <div className="mt-6 rounded-xl border border-white/10 bg-black/20 p-4">

              <p className="text-sm font-medium">
                🔒 Secure Payment
              </p>

              <p className="text-xs text-gray-500 mt-1">
                You will be redirected to Razorpay Checkout to complete your payment.
              </p>

            </div>

            {/* Booking Error */}

            {bookingError && (
              <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4">

                <p className="text-red-400 text-sm">
                  {bookingError}
                </p>

              </div>
            )}

            {/* Confirm / Pay Button */}

            <button
              type="button"
              onClick={handleBooking}
              disabled={
                bookingLoading ||
                event.availableTickets <= 0
              }
              className="w-full mt-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {bookingLoading
                ? "Processing..."
                : `Pay ₹${totalAmount}`}
            </button>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Booking