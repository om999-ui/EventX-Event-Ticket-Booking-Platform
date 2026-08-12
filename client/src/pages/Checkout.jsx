import { Link, useLocation } from "react-router-dom"

function Checkout() {
  const location = useLocation()

  const booking = location.state

  if (!booking) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-3xl font-bold">
            No booking selected
          </h1>

          <p className="text-gray-400 mt-3">
            Please select an event first.
          </p>

          <Link
            to="/events"
            className="inline-block mt-6 px-6 py-3 bg-white text-black rounded-xl font-semibold"
          >
            Browse Events
          </Link>

        </div>

      </div>
    )
  }

  const {
    event,
    quantity,
    totalAmount,
  } = booking

  return (
    <div className="min-h-screen bg-black text-white pt-28 pb-20">

      <div className="max-w-5xl mx-auto px-6">

        <Link
          to={`/events/${event.id}`}
          className="text-gray-400 hover:text-white"
        >
          ← Back to event
        </Link>


        <h1 className="text-4xl font-bold mt-8">
          Checkout
        </h1>

        <p className="text-gray-400 mt-2">
          Review your booking before payment.
        </p>


        <div className="grid lg:grid-cols-[1fr_380px] gap-8 mt-10">


          {/* Booking details */}
          <div className="border border-white/10 rounded-3xl p-7">

            <h2 className="text-xl font-semibold">
              Your booking
            </h2>


            <div className="flex gap-5 mt-7">

              <img
                src={event.image}
                alt={event.title}
                className="w-32 h-24 object-cover rounded-xl"
              />

              <div>

                <h3 className="text-lg font-semibold">
                  {event.title}
                </h3>

                <p className="text-gray-400 text-sm mt-2">
                  📅 {event.date}
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  📍 {event.location}
                </p>

              </div>

            </div>


            <div className="h-px bg-white/10 my-7" />


            <div className="space-y-4">

              <div className="flex justify-between">
                <span className="text-gray-400">
                  Ticket price
                </span>

                <span>
                  ₹{event.price.toLocaleString("en-IN")}
                </span>
              </div>


              <div className="flex justify-between">
                <span className="text-gray-400">
                  Quantity
                </span>

                <span>
                  × {quantity}
                </span>
              </div>


              <div className="flex justify-between">
                <span className="text-gray-400">
                  Platform fee
                </span>

                <span>
                  ₹0
                </span>
              </div>

            </div>

          </div>


          {/* Summary */}
          <div className="border border-white/10 rounded-3xl p-7 h-fit">

            <h2 className="text-xl font-semibold">
              Order summary
            </h2>


            <div className="h-px bg-white/10 my-6" />


            <div className="flex justify-between text-gray-400">
              <span>
                Subtotal
              </span>

              <span>
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>
            </div>


            <div className="flex justify-between text-gray-400 mt-4">
              <span>
                Platform fee
              </span>

              <span>
                ₹0
              </span>
            </div>


            <div className="h-px bg-white/10 my-6" />


            <div className="flex justify-between">

              <span className="font-semibold">
                Total
              </span>

              <span className="text-2xl font-bold">
                ₹{totalAmount.toLocaleString("en-IN")}
              </span>

            </div>


            <button
              className="w-full mt-7 py-4 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition"
            >
              Proceed to Payment
            </button>


            <p className="text-xs text-gray-500 text-center mt-4">
              Secure payment powered by Razorpay
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Checkout