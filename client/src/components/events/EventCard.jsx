import { Link } from "react-router-dom"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"

function EventCard({
  id,
  image,
  title,
  location,
  date,
  price,
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl">

      {/* Subtle hover glow */}
      <div className="absolute inset-0 rounded-2xl ring-1 ring-transparent group-hover:ring-black/10 transition-all duration-500 pointer-events-none z-10" />

      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-gray-100">

        <img
          src={image || FALLBACK_IMAGE}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE
            }
          }}
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

        {/* Featured badge */}
        <div className="absolute top-4 left-4 bg-black/75 text-white backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-medium transition-transform duration-500 group-hover:translate-y-1">
          Featured
        </div>

      </div>

      {/* Content */}
      <div className="p-5">

        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-1 transition-colors duration-300">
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
              ₹{Number(price || 0).toLocaleString("en-IN")}
            </p>
          </div>

          {/* View Event */}
          <Link
            to={`/events/${id}`}
            className="group/button px-4 py-2 rounded-lg bg-black text-white text-sm font-semibold transition-all duration-300 hover:bg-gray-800 hover:px-5"
          >
            <span className="inline-flex items-center gap-1.5">
              View Event
              <span className="transition-transform duration-300 group-hover/button:translate-x-1">
                →
              </span>
            </span>
          </Link>

        </div>

      </div>

    </div>
  )
}

export default EventCard