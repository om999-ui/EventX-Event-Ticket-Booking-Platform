import { Link } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold text-lg">
            E
          </div>

          <span className="text-2xl font-bold tracking-tight">
            EventX
          </span>
        </Link>


        {/* Navigation */}

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">

          <Link
            to="/"
            className="text-white hover:text-gray-300 transition"
          >
            Home
          </Link>

          <Link
            to="/events"
            className="text-gray-300 hover:text-white transition"
          >
            Events
          </Link>

          <Link
            to="/"
            className="text-gray-300 hover:text-white transition"
          >
            About
          </Link>

          <Link
            to="/"
            className="text-gray-300 hover:text-white transition"
          >
            Contact
          </Link>

          {/* Organizer Navigation */}

          {isAuthenticated && user?.role === "organizer" && (
            <Link
              to="/organizer/dashboard"
              className="text-gray-300 hover:text-white transition"
            >
              Dashboard
            </Link>
          )}

          {/* Admin Navigation */}

          {isAuthenticated && user?.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className="text-gray-300 hover:text-white transition"
            >
              Admin
            </Link>
          )}

        </div>


        {/* Right Side */}

        <div className="flex items-center gap-3">

          {!isAuthenticated ? (

            <>
              {/* Login */}

              <Link
                to="/login"
                className="hidden sm:block px-4 py-2 text-sm font-medium text-white hover:text-gray-300 transition"
              >
                Login
              </Link>


              {/* Sign Up */}

              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-gray-200 transition"
              >
                Sign Up
              </Link>
            </>

          ) : (

            <>
              {/* User Name */}

              <Link
                to="/profile"
                className="hidden sm:block text-sm text-gray-300 hover:text-white transition"
              >
                <Link
                  to="/my-bookings"
                  className="hidden sm:block text-sm text-gray-300 hover:text-white transition"
                >
                  My Bookings
                </Link>
                Hi, {user?.name}
              </Link>


              {/* Logout */}

              <button
                onClick={logout}
                className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </>

          )}

        </div>

      </div>

    </nav>
  )
}

export default Navbar