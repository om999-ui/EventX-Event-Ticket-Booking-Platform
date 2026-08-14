import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

import { getEventById } from "../services/eventService"

import {
  createPaymentOrder,
  verifyPayment,
} from "../services/paymentService"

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
        setError("")

        const data = await getEventById(id)

        setEvent(data.event)
      } catch (error) {
        console.error(
          "Failed to fetch event:",
          error
        )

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
    ? Number(event.ticketPrice || 0) * quantity
    : 0

  // ========================================
  // Increase Quantity
  // ========================================

  const increaseQuantity = () => {
    if (
      event &&
      quantity < event.availableTickets
    ) {
      setQuantity((current) => current + 1)
    }
  }

  // ========================================
  // Decrease Quantity
  // ========================================

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((current) => current - 1)
    }
  }

  // ========================================
  // Load Razorpay Checkout
  // ========================================

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }

      const existingScript =
        document.querySelector(
          'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
        )

      if (existingScript) {
        existingScript.addEventListener(
          "load",
          () => resolve(true)
        )

        existingScript.addEventListener(
          "error",
          () => resolve(false)
        )

        return
      }

      const script =
        document.createElement("script")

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
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    if (!event) {
      setBookingError(
        "Event information is missing."
      )
      return
    }

    if (event.availableTickets <= 0) {
      setBookingError(
        "No tickets are available."
      )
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

        setBookingLoading(false)
        return
      }

      // ========================================
      // Create Razorpay Order
      // ========================================

      const data = await createPaymentOrder(
        event._id,
        quantity
      )

      if (!data.success) {
        throw new Error(
          data.message ||
            "Failed to create payment order."
        )
      }

      const order = data.order

      if (!order?.id) {
        throw new Error(
          "Invalid payment order received from server."
        )
      }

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

        handler: async function (
          paymentResponse
        ) {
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

            const verifyData =
              await verifyPayment({
                eventId: event._id,

                quantity,

                razorpay_order_id:
                  paymentResponse.razorpay_order_id,

                razorpay_payment_id:
                  paymentResponse.razorpay_payment_id,

                razorpay_signature:
                  paymentResponse.razorpay_signature,
              })

            if (!verifyData.success) {
              throw new Error(
                verifyData.message ||
                  "Payment verification failed."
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
              error.response?.data?.message ||
                error.message ||
                "Payment was successful but verification failed."
            )
          } finally {
            setBookingLoading(false)
          }
        },

        // ========================================
        // Prefill
        // ========================================

        prefill: {
          name: "",
          email: "",
        },

        // ========================================
        // Theme
        // ========================================

        theme: {
          color: "#000000",
        },

        // ========================================
        // Razorpay Modal
        // ========================================

        modal: {
          ondismiss: function () {
            setBookingLoading(false)
          },
        },
      }

      // ========================================
      // Create Razorpay Instance
      // ========================================

      const razorpay =
        new window.Razorpay(options)

      // ========================================
      // Payment Failed
      // ========================================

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

      // ========================================
      // Open Razorpay Checkout
      // ========================================

      razorpay.open()

    } catch (error) {
      console.error(
        "Payment initialization error:",
        error
      )

      setBookingError(
        error.response?.data?.message ||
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
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="w-10 h-10 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto" />

          <p className="text-gray-400 mt-5">
            Loading booking...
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
            {error ||
              "This event does not exist."}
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
  // Booking Page
  // ========================================

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">

        {/* ========================================
            Back
        ======================================== */}

        <Link
          to={`/events/${event._id}`}
          className="inline-flex items-center text-sm sm:text-base text-gray-400 hover:text-white transition"
        >
          ← Back to Event
        </Link>


        {/* ========================================
            Heading
        ======================================== */}

        <div className="mt-8 sm:mt-10">

          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-gray-500">
            Booking
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 leading-tight">
            Book Your Tickets
          </h1>

          <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
            Secure your tickets with Razorpay.
          </p>

        </div>


        {/* ========================================
            Main Grid
        ======================================== */}

        <div className="grid lg:grid-cols-2 gap-7 lg:gap-10 mt-8 sm:mt-12">


          {/* ========================================
              Event Summary
          ======================================== */}

          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-white/5">

            {/* Event Image */}

            <div className="h-56 sm:h-72 lg:h-80 overflow-hidden">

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


            {/* Event Details */}

            <div className="p-5 sm:p-6">

              <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-gray-500">
                {event.category}
              </p>

              <h2 className="text-xl sm:text-2xl font-bold mt-2 sm:mt-3 leading-tight">
                {event.title}
              </h2>


              <div className="mt-5 space-y-3 text-sm sm:text-base text-gray-400">

                <p className="flex items-start gap-2">
                  <span>📍</span>
                  <span>
                    {event.city}
                  </span>
                </p>

                <p className="flex items-start gap-2">
                  <span>🏢</span>
                  <span>
                    {event.venue}
                  </span>
                </p>

                <p className="flex items-start gap-2">
                  <span>📅</span>

                  <span>
                    {event.date
                      ? new Date(
                          event.date
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          }
                        )
                      : "Date not available"}
                  </span>

                </p>

                <p className="flex items-start gap-2">
                  <span>🕐</span>
                  <span>
                    {event.time}
                  </span>
                </p>

              </div>

            </div>

          </div>


          {/* ========================================
              Booking Summary
          ======================================== */}

          <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 lg:p-8">

            <h2 className="text-xl sm:text-2xl font-semibold">
              Select Tickets
            </h2>

            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Choose how many tickets you want to purchase.
            </p>


            {/* ========================================
                Ticket Price
            ======================================== */}

            <div className="mt-7 sm:mt-8 flex items-center justify-between gap-4">

              <span className="text-gray-400 text-sm sm:text-base">
                Price per ticket
              </span>

              <span className="text-lg sm:text-xl font-semibold whitespace-nowrap">
                ₹
                {Number(
                  event.ticketPrice || 0
                ).toLocaleString("en-IN")}
              </span>

            </div>


            {/* ========================================
                Quantity
            ======================================== */}

            <div className="mt-7 sm:mt-8">

              <p className="text-sm text-gray-400 mb-3">
                Number of tickets
              </p>


              <div className="flex items-center justify-between border border-white/10 rounded-xl p-2">

                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  aria-label="Decrease ticket quantity"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-white/10 hover:bg-white/20 transition disabled:opacity-30 disabled:cursor-not-allowed text-xl"
                >
                  −
                </button>


                <div className="text-center">

                  <span className="text-xl sm:text-2xl font-semibold">
                    {quantity}
                  </span>

                  <p className="text-xs text-gray-500 mt-0.5">
                    ticket{quantity !== 1 ? "s" : ""}
                  </p>

                </div>


                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={
                    quantity >=
                    event.availableTickets
                  }
                  aria-label="Increase ticket quantity"
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg bg-white/10 hover:bg-white/20 transition disabled:opacity-30 disabled:cursor-not-allowed text-xl"
                >
                  +
                </button>

              </div>


              <p className="text-xs text-gray-500 mt-3">
                {event.availableTickets} tickets currently available
              </p>

            </div>


            {/* ========================================
                Total
            ======================================== */}

            <div className="border-t border-white/10 mt-7 sm:mt-8 pt-5 sm:pt-6">

              <div className="flex items-center justify-between gap-4">

                <span className="text-gray-400">
                  Total
                </span>

                <span className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
                  ₹
                  {Number(
                    totalAmount
                  ).toLocaleString("en-IN")}
                </span>

              </div>

            </div>


            {/* ========================================
                Payment Info
            ======================================== */}

            <div className="mt-5 sm:mt-6 rounded-xl border border-white/10 bg-black/20 p-4">

              <p className="text-sm font-medium">
                🔒 Secure Payment
              </p>

              <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                You will be redirected to Razorpay Checkout to complete your payment.
              </p>

            </div>


            {/* ========================================
                Booking Error
            ======================================== */}

            {bookingError && (

              <div className="mt-5 sm:mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4">

                <p className="text-red-400 text-sm leading-relaxed">
                  {bookingError}
                </p>

              </div>

            )}


            {/* ========================================
                Pay Button
            ======================================== */}

            <button
              type="button"
              onClick={handleBooking}
              disabled={
                bookingLoading ||
                event.availableTickets <= 0
              }
              className="w-full mt-6 sm:mt-8 py-3.5 sm:py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {bookingLoading
                ? "Processing..."
                : `Pay ₹${Number(
                    totalAmount
                  ).toLocaleString("en-IN")}`}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Secure payment powered by Razorpay
            </p>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Booking