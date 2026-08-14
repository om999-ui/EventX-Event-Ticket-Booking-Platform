import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"

import EventCard from "../components/events/EventCard"
import { getEvents } from "../services/eventService"

function Events() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [events, setEvents] = useState([])

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  )

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  )

  const [location, setLocation] = useState(
    searchParams.get("location") || "All"
  )

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [showMobileFilters, setShowMobileFilters] =
    useState(false)

  // ========================================
  // Fetch Events
  // ========================================

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)
        setError("")

        const data = await getEvents()

        setEvents(data.events || [])
      } catch (err) {
        console.error(
          "Failed to fetch events:",
          err
        )

        setError(
          err.response?.data?.message ||
            "Unable to load events."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  // ========================================
  // Sync URL -> State
  // ========================================

  useEffect(() => {
    setSearch(
      searchParams.get("search") || ""
    )

    setCategory(
      searchParams.get("category") || "All"
    )

    setLocation(
      searchParams.get("location") || "All"
    )
  }, [searchParams])

  // ========================================
  // Update URL
  // ========================================

  const updateFilters = (
    newSearch,
    newCategory,
    newLocation
  ) => {
    const params = {}

    if (newSearch.trim()) {
      params.search = newSearch.trim()
    }

    if (
      newCategory &&
      newCategory !== "All"
    ) {
      params.category = newCategory
    }

    if (
      newLocation &&
      newLocation !== "All"
    ) {
      params.location = newLocation
    }

    setSearchParams(params)
  }

  // ========================================
  // Categories
  // ========================================

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        events
          .map((event) => event.category)
          .filter(Boolean)
      ),
    ]

    return ["All", ...uniqueCategories]
  }, [events])

  // ========================================
  // Locations
  // ========================================

  const locations = useMemo(() => {
    const uniqueLocations = [
      ...new Set(
        events
          .map((event) => event.city)
          .filter(Boolean)
      ),
    ]

    return ["All", ...uniqueLocations]
  }, [events])

  // ========================================
  // Search + Filter
  // ========================================

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchText =
        search.trim().toLowerCase()

      const matchesSearch =
        !searchText ||
        event.title
          ?.toLowerCase()
          .includes(searchText) ||
        event.description
          ?.toLowerCase()
          .includes(searchText) ||
        event.city
          ?.toLowerCase()
          .includes(searchText) ||
        event.venue
          ?.toLowerCase()
          .includes(searchText) ||
        event.category
          ?.toLowerCase()
          .includes(searchText)

      const matchesCategory =
        category === "All" ||
        event.category === category

      const matchesLocation =
        location === "All" ||
        event.city === location

      return (
        matchesSearch &&
        matchesCategory &&
        matchesLocation
      )
    })
  }, [
    events,
    search,
    category,
    location,
  ])

  // ========================================
  // Filtering State
  // ========================================

  const isFiltering =
    search.trim() !== "" ||
    category !== "All" ||
    location !== "All"

  // ========================================
  // Clear Filters
  // ========================================

  const clearFilters = () => {
    setSearch("")
    setCategory("All")
    setLocation("All")
    setSearchParams({})
    setShowMobileFilters(false)
  }

  // ========================================
  // Format Date
  // ========================================

  const formatDate = (date) => {
    if (!date) {
      return "Date not available"
    }

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date not available"
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    )
  }

  // ========================================
  // Search Handler
  // ========================================

  const handleSearchChange = (e) => {
    const value = e.target.value

    setSearch(value)

    updateFilters(
      value,
      category,
      location
    )
  }

  // ========================================
  // Category Handler
  // ========================================

  const handleCategoryChange = (value) => {
    setCategory(value)

    updateFilters(
      search,
      value,
      location
    )
  }

  // ========================================
  // Location Handler
  // ========================================

  const handleLocationChange = (value) => {
    setLocation(value)

    updateFilters(
      search,
      category,
      value
    )
  }

  // ========================================
  // Filter Controls
  // ========================================

  const FilterControls = () => (
    <div className="space-y-7">

      {/* Category */}

      <div>

        <h3 className="text-sm font-semibold text-gray-500 mb-3">
          Category
        </h3>

        <div className="space-y-1.5">

          {categories.map((item) => (

            <button
              key={item}
              type="button"
              onClick={() =>
                handleCategoryChange(item)
              }
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${
                category === item
                  ? "bg-white text-black"
                  : "text-gray-500 hover:text-white hover:bg-white/10"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>


      {/* Location */}

      <div>

        <h3 className="text-sm font-semibold text-gray-500 mb-3">
          Location
        </h3>

        <div className="space-y-1.5">

          {locations.map((item) => (

            <button
              key={item}
              type="button"
              onClick={() =>
                handleLocationChange(item)
              }
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${
                location === item
                  ? "bg-white text-black"
                  : "text-gray-500 hover:text-white hover:bg-white/10"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

    </div>
  )

  // ========================================
  // Render
  // ========================================

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* ========================================
          Header
      ======================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32">

        <div className="max-w-3xl">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Discover
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-3 leading-tight">
            Explore Events
          </h1>

          <p className="text-gray-500 text-base sm:text-lg mt-4 sm:mt-5 leading-relaxed">
            Discover concerts, sports, comedy shows,
            conferences and experiences happening around you.
          </p>

        </div>


        {/* Search */}

        <div className="mt-7 sm:mt-10 max-w-3xl">

          <div className="flex items-center bg-white/10 border border-white/10 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 focus-within:border-white/30 transition">

            <span className="text-gray-500 px-2 sm:px-4">
              🔍
            </span>

            <input
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search events, venues, cities..."
              className="min-w-0 flex-1 px-1 sm:px-2 py-3 bg-transparent text-white text-sm sm:text-base placeholder:text-gray-500 outline-none"
            />

            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("")
                  updateFilters(
                    "",
                    category,
                    location
                  )
                }}
                className="px-2 sm:px-3 text-gray-500 hover:text-white transition"
              >
                ✕
              </button>
            )}

          </div>

        </div>

      </section>


      {/* ========================================
          Main Content
      ======================================== */}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 sm:mt-14 pb-16 sm:pb-20">

        {/* ========================================
            Mobile Filters
        ======================================== */}

        <div className="lg:hidden mb-8">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() =>
                setShowMobileFilters(
                  (current) => !current
                )
              }
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-sm font-medium hover:bg-white/10 transition"
            >
              <span>☰</span>

              <span>
                Filters
              </span>

              {isFiltering && (
                <span className="w-2 h-2 rounded-full bg-white" />
              )}
            </button>


            {isFiltering && (
              <button
                type="button"
                onClick={clearFilters}
                className="px-4 py-3 rounded-xl border border-white/10 text-gray-400 text-sm hover:text-white hover:bg-white/5 transition"
              >
                Clear
              </button>
            )}

          </div>


          {/* Mobile Filter Panel */}

          {showMobileFilters && (
            <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">

              <FilterControls />

            </div>
          )}

        </div>


        {/* ========================================
            Desktop Grid
        ======================================== */}

        <div className="grid lg:grid-cols-[220px_1fr] gap-8 lg:gap-10">

          {/* ========================================
              Desktop Filters
          ======================================== */}

          <aside className="hidden lg:block">

            <div className="sticky top-28">

              <div className="flex items-center justify-between mb-6">

                <h2 className="text-lg font-semibold">
                  Filters
                </h2>

                {isFiltering && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs text-gray-500 hover:text-white transition"
                  >
                    Clear
                  </button>
                )}

              </div>

              <FilterControls />

            </div>

          </aside>


          {/* ========================================
              Events
          ======================================== */}

          <div className="min-w-0">

            {/* Result Header */}

            {!loading && !error && (

              <div className="flex flex-col gap-4 mb-6">

                <div className="flex items-center justify-between gap-4">

                  <p className="text-sm sm:text-base text-gray-500">

                    <span className="text-white font-semibold">
                      {filteredEvents.length}
                    </span>{" "}

                    {isFiltering
                      ? filteredEvents.length === 1
                        ? "event found"
                        : "events found"
                      : filteredEvents.length === 1
                        ? "event available"
                        : "events available"}

                  </p>

                </div>


                {/* Active Filters */}

                {isFiltering && (

                  <div className="flex flex-wrap gap-2">

                    {search && (
                      <span className="max-w-full truncate px-3 py-1.5 rounded-full bg-white/10 text-xs text-gray-300">
                        Search: {search}
                      </span>
                    )}

                    {category !== "All" && (
                      <span className="px-3 py-1.5 rounded-full bg-white/10 text-xs text-gray-300">
                        {category}
                      </span>
                    )}

                    {location !== "All" && (
                      <span className="px-3 py-1.5 rounded-full bg-white/10 text-xs text-gray-300">
                        {location}
                      </span>
                    )}

                  </div>

                )}

              </div>

            )}


            {/* ========================================
                Loading
            ======================================== */}

            {loading && (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">

                {[1, 2, 3, 4, 5, 6].map(
                  (item) => (

                    <div
                      key={item}
                      className="overflow-hidden rounded-2xl bg-white border border-gray-200 animate-pulse"
                    >

                      <div className="h-52 sm:h-56 bg-gray-200" />

                      <div className="p-5">

                        <div className="h-5 bg-gray-200 rounded w-3/4" />

                        <div className="h-4 bg-gray-200 rounded w-1/2 mt-4" />

                        <div className="h-4 bg-gray-200 rounded w-2/3 mt-3" />

                        <div className="flex justify-between gap-3 mt-6">

                          <div className="h-8 bg-gray-200 rounded w-20" />

                          <div className="h-9 bg-gray-200 rounded w-28" />

                        </div>

                      </div>

                    </div>

                  )
                )}

              </div>

            )}


            {/* ========================================
                Error
            ======================================== */}

            {!loading && error && (

              <div className="border border-red-500/20 bg-red-500/10 rounded-2xl p-8 sm:p-12 lg:p-16 text-center">

                <div className="text-4xl mb-4">
                  ⚠️
                </div>

                <h2 className="text-xl font-semibold text-red-400">
                  Something went wrong
                </h2>

                <p className="text-red-400 mt-2 text-sm sm:text-base">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    window.location.reload()
                  }
                  className="mt-6 px-5 py-2.5 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  Try Again
                </button>

              </div>

            )}


            {/* ========================================
                Events
            ======================================== */}

            {!loading &&
              !error &&
              filteredEvents.length > 0 && (

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">

                  {filteredEvents.map(
                    (event) => (

                      <EventCard
                        key={event._id}
                        id={event._id}
                        image={event.image}
                        title={event.title}
                        location={event.city}
                        date={formatDate(event.date)}
                        price={event.ticketPrice}
                      />

                    )
                  )}

                </div>

              )}


            {/* ========================================
                No Events
            ======================================== */}

            {!loading &&
              !error &&
              filteredEvents.length === 0 && (

                <div className="border border-white/10 rounded-2xl p-10 sm:p-16 text-center">

                  <div className="text-4xl mb-4">
                    🔍
                  </div>

                  <h2 className="text-xl font-semibold">
                    No events found
                  </h2>

                  <p className="text-gray-500 mt-2 max-w-md mx-auto text-sm sm:text-base">
                    We couldn't find any events matching
                    your current search or filters.
                  </p>

                  {isFiltering && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-6 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                    >
                      Clear Filters
                    </button>
                  )}

                </div>

              )}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Events