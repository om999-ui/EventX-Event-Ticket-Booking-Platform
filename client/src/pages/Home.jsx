import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

import CategoryCard from "../components/events/CategoryCard"
import EventCard from "../components/events/EventCard"

function Home() {
  const navigate = useNavigate()

  const [search, setSearch] = useState("")

  // ========================================
  // Categories
  // ========================================

  const categories = [
    {
      icon: "🎵",
      title: "Music",
      count: 124,
    },
    {
      icon: "😂",
      title: "Comedy",
      count: 86,
    },
    {
      icon: "🏏",
      title: "Sports",
      count: 72,
    },
    {
      icon: "💻",
      title: "Technology",
      count: 58,
    },
    {
      icon: "🎨",
      title: "Workshop",
      count: 43,
    },
    {
      icon: "🎭",
      title: "Other",
      count: 31,
    },
  ]

  // ========================================
  // Featured Events
  // ========================================

  const events = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80",
      title: "Live Music Festival",
      location: "Pune",
      date: "25 September 2026",
      price: 999,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=900&q=80",
      title: "Comedy Night Live",
      location: "Mumbai",
      date: "28 September 2026",
      price: 499,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=900&q=80",
      title: "Cricket Championship",
      location: "Pune",
      date: "5 October 2026",
      price: 799,
    },
  ]

  // ========================================
  // Search
  // ========================================

  const handleSearch = (e) => {
    e?.preventDefault()

    const trimmedSearch = search.trim()

    if (!trimmedSearch) {
      navigate("/events")
      return
    }

    navigate(
      `/events?search=${encodeURIComponent(
        trimmedSearch
      )}`
    )
  }

  // ========================================
  // Category
  // ========================================

  const handleCategoryClick = (category) => {
    navigate(
      `/events?category=${encodeURIComponent(
        category
      )}`
    )
  }

  return (
    <div className="bg-black text-white">

      {/* ========================================
          Hero
      ======================================== */}

      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* Background */}

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=2000&q=80')",
          }}
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-black/65" />

        {/* Content */}

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-3xl">

            <p className="uppercase tracking-[0.3em] text-sm font-semibold text-gray-300 mb-6">
              Discover unforgettable experiences
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Find your next
              <span className="block text-gray-300">
                unforgettable event.
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl">
              Discover concerts, comedy shows, sports,
              conferences and experiences happening around you.
            </p>


            {/* ========================================
                Search
            ======================================== */}

            <form
              onSubmit={handleSearch}
              className="mt-10 bg-white rounded-2xl p-2 flex flex-col sm:flex-row max-w-2xl"
            >

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search events, artists, venues..."
                className="flex-1 px-5 py-4 text-black outline-none rounded-xl"
              />

              <button
                type="submit"
                className="mt-2 sm:mt-0 px-7 py-4 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition"
              >
                Search
              </button>

            </form>


            {/* ========================================
                Explore Events
            ======================================== */}

            <div className="mt-6">

              <Link
                to="/events"
                className="inline-flex items-center px-7 py-3.5 border border-white/40 rounded-xl font-semibold hover:bg-white hover:text-black transition"
              >
                Explore Events
                <span className="ml-2 transition-transform duration-300 hover:translate-x-1">
                  →
                </span>
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================
          Categories
      ======================================== */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="flex items-end justify-between mb-10">

          <div>

            <p className="text-sm uppercase tracking-widest text-gray-500">
              Explore
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Browse by category
            </h2>

            <p className="text-gray-500 mt-3">
              Find experiences based on what you love.
            </p>

          </div>


          {/* View all */}

          <Link
            to="/events"
            className="hidden md:inline-flex text-sm text-gray-400 hover:text-white transition items-center gap-1"
          >
            View all
            <span>→</span>
          </Link>

        </div>


        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

          {categories.map((category) => (

            <button
              key={category.title}
              type="button"
              onClick={() =>
                handleCategoryClick(
                  category.title
                )
              }
              className="text-left focus:outline-none focus:ring-2 focus:ring-white/30 rounded-2xl"
            >

              <CategoryCard
                icon={category.icon}
                title={category.title}
                count={category.count}
              />

            </button>

          ))}

        </div>


        {/* Mobile View All */}

        <div className="mt-8 md:hidden">

          <Link
            to="/events"
            className="inline-flex items-center text-sm text-gray-400 hover:text-white transition gap-1"
          >
            View all events
            <span>→</span>
          </Link>

        </div>

      </section>


      {/* ========================================
          Featured Events
      ======================================== */}

      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="flex items-end justify-between mb-10">

          <div>

            <p className="text-sm uppercase tracking-widest text-gray-500">
              Don't miss out
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Featured events
            </h2>

            <p className="text-gray-500 mt-3">
              Handpicked experiences you might love.
            </p>

          </div>


          {/* View all */}

          <Link
            to="/events"
            className="hidden md:inline-flex text-sm text-gray-400 hover:text-white transition items-center gap-1"
          >
            View all
            <span>→</span>
          </Link>

        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {events.map((event) => (

            <EventCard
              key={event.id}
              id={event.id}
              image={event.image}
              title={event.title}
              location={event.location}
              date={event.date}
              price={event.price}
            />

          ))}

        </div>


        {/* Mobile View All */}

        <div className="mt-8 md:hidden">

          <Link
            to="/events"
            className="inline-flex items-center text-sm text-gray-400 hover:text-white transition gap-1"
          >
            View all events
            <span>→</span>
          </Link>

        </div>

      </section>


      {/* ========================================
          Why EventX
      ======================================== */}

      <section className="border-y border-white/10 bg-white/[0.02]">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="max-w-2xl">

            <p className="text-sm uppercase tracking-widest text-gray-500">
              Why EventX
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything you need to experience more.
            </h2>

          </div>


          <div className="grid md:grid-cols-3 gap-8 mt-14">

            {/* Easy Booking */}

            <div className="group">

              <div className="text-3xl mb-5 transition-transform duration-300 group-hover:scale-110">
                🎟️
              </div>

              <h3 className="text-xl font-semibold">
                Easy booking
              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">
                Find your event, choose your tickets
                and complete your booking in just a few clicks.
              </p>

            </div>


            {/* Secure Payments */}

            <div className="group">

              <div className="text-3xl mb-5 transition-transform duration-300 group-hover:scale-110">
                🔒
              </div>

              <h3 className="text-xl font-semibold">
                Secure payments
              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">
                Your payments are processed securely through
                trusted online payment infrastructure.
              </p>

            </div>


            {/* Digital Tickets */}

            <div className="group">

              <div className="text-3xl mb-5 transition-transform duration-300 group-hover:scale-110">
                📱
              </div>

              <h3 className="text-xl font-semibold">
                Digital tickets
              </h3>

              <p className="text-gray-400 mt-3 leading-relaxed">
                Get your digital ticket with a unique QR code
                after completing your booking.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ========================================
          CTA
      ======================================== */}

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="rounded-3xl bg-white text-black p-10 md:p-16 text-center">

          <h2 className="text-3xl md:text-5xl font-bold">
            Ready for your next experience?
          </h2>

          <p className="text-gray-600 mt-4 max-w-xl mx-auto">
            Discover events happening around you and
            book your tickets today.
          </p>


          <Link
            to="/events"
            className="inline-flex items-center mt-8 px-8 py-4 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Explore Events
            <span className="ml-2">
              →
            </span>
          </Link>

        </div>

      </section>

    </div>
  )
}

export default Home