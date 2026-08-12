import { useEffect, useState } from "react"
import EventCard from "../components/events/EventCard"
import { getEvents } from "../services/eventService"

function Events() {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [location, setLocation] = useState("All")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true)

        const data = await getEvents()

        setEvents(data.events || [])
      } catch (err) {
        console.error("Failed to fetch events:", err)

        setError("Unable to load events.")
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  // Get unique categories
  const categories = [
    "All",
    ...new Set(
      events
        .map((event) => event.category)
        .filter(Boolean)
    ),
  ]

  // Get unique locations
  const locations = [
    "All",
    ...new Set(
      events
        .map((event) => event.city)
        .filter(Boolean)
    ),
  ]

  // Filter events
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title
        ?.toLowerCase()
        .includes(search.toLowerCase())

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

  // Check whether user is actually searching/filtering
  const isFiltering =
    search.trim() !== "" ||
    category !== "All" ||
    location !== "All"

  // Format date
  const formatDate = (date) => {
    if (!date) return "Date not available"

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 pt-32">

        <div className="max-w-3xl">

          <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
            Discover
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mt-3">
            Explore Events
          </h1>

          <p className="text-gray-500 text-lg mt-5">
            Discover concerts, sports, comedy shows,
            conferences and experiences happening around you.
          </p>

        </div>

        {/* Search */}
        <div className="mt-10 max-w-3xl">

          <div className="flex items-center bg-white/10 border border-white/10 rounded-2xl p-2">

            <span className="text-gray-500 px-4">
              🔍
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              className="flex-1 px-2 py-3 bg-transparent text-white placeholder:text-gray-500 outline-none"
            />

          </div>

        </div>

      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-6 mt-14 pb-20">

        <div className="grid lg:grid-cols-[220px_1fr] gap-10">

          {/* Filters */}
          <aside>

            <div className="sticky top-28">

              <h2 className="text-lg font-semibold mb-6">
                Filters
              </h2>

              {/* Category */}
              <div className="mb-8">

                <h3 className="text-sm font-semibold text-gray-500 mb-4">
                  Category
                </h3>

                <div className="space-y-2">

                  {categories.map((item) => (

                    <button
                      key={item}
                      onClick={() => setCategory(item)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition ${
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

                <h3 className="text-sm font-semibold text-gray-500 mb-4">
                  Location
                </h3>

                <div className="space-y-2">

                  {locations.map((item) => (

                    <button
                      key={item}
                      onClick={() => setLocation(item)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition ${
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

          </aside>

          {/* Events */}
          <div>

            <div className="flex items-center justify-between mb-6">

              {!loading && !error && (
                <p className="text-gray-500">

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
              )}

            </div>

            {/* Loading */}
            {loading && (

              <div className="border border-white/10 rounded-2xl p-16 text-center">

                <p className="text-gray-500">
                  Loading events...
                </p>

              </div>

            )}

            {/* Error */}
            {!loading && error && (

              <div className="border border-red-500/20 bg-red-500/10 rounded-2xl p-16 text-center">

                <h2 className="text-xl font-semibold text-red-400">
                  Something went wrong
                </h2>

                <p className="text-red-400 mt-2">
                  {error}
                </p>

              </div>

            )}

            {/* Events */}
            {!loading &&
              !error &&
              filteredEvents.length > 0 && (

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

                  {filteredEvents.map((event) => (

                    <EventCard
                      key={event._id}
                      id={event._id}
                      image={event.image}
                      title={event.title}
                      location={event.city}
                      date={formatDate(event.date)}
                      price={event.ticketPrice}
                    />

                  ))}

                </div>

              )}

            {/* No events */}
            {!loading &&
              !error &&
              filteredEvents.length === 0 && (

                <div className="border border-white/10 rounded-2xl p-16 text-center">

                  <div className="text-4xl mb-4">
                    🔍
                  </div>

                  <h2 className="text-xl font-semibold">
                    No events found
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Try changing your search or filters.
                  </p>

                </div>

              )}

          </div>

        </div>

      </section>

    </div>
  )
}

export default Events