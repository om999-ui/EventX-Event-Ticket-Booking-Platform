function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-sm animate-pulse">

      {/* Image skeleton */}
      <div className="h-56 bg-gray-200" />

      {/* Content skeleton */}
      <div className="p-5">

        {/* Title */}
        <div className="h-6 bg-gray-200 rounded-md w-3/4" />

        {/* Location */}
        <div className="h-4 bg-gray-200 rounded-md w-1/2 mt-4" />

        {/* Date */}
        <div className="h-4 bg-gray-200 rounded-md w-2/3 mt-3" />

        {/* Bottom */}
        <div className="flex items-center justify-between mt-6">

          <div>
            <div className="h-3 bg-gray-200 rounded w-20" />
            <div className="h-6 bg-gray-200 rounded-md w-16 mt-2" />
          </div>

          <div className="h-10 bg-gray-200 rounded-lg w-28" />

        </div>

      </div>

    </div>
  )
}

export default EventCardSkeleton