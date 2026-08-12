import { Link } from "react-router-dom"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"

function EventCard({ id, image, title, location, date, price }) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gray-100">

        <img
          src={image || FALLBACK_IMAGE}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            // Prevent infinite loop if fallback itself fails
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE
            }
          }}
        />

        {/* Featured badge */}
        <div className="absolute top-4 left-4 bg-black/75 text-white backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium">
          Featured
        </div>

      </div>

      {/* Content */}
      <div className="p-5">

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">
          {title}
        </h3>

        {/* Location */}
        <p className="text-gray-500 text-sm mt-3">
          📍 {location}
        </p>

        {/* Date */}
        <p className="text-gray-500 text-sm mt-2">
          📅 {date}
        </p>

        {/* Bottom section */}
        <div className="flex items-center justify-between mt-5">

          {/* Price */}
          <div>
            <p className="text-xs text-gray-400">
              Starting from
            </p>

            <p className="text-lg font-bold text-gray-900">
              ₹{price}
            </p>
          </div>

          {/* View Event */}
          <Link
            to={`/events/${id}`}
            className="px-4 py-2 rounded-lg bg-black text-white text-sm font-semibold hover:bg-gray-800 transition"
          >
            View Event
          </Link>

        </div>

      </div>

    </div>
  )
}

export default EventCard