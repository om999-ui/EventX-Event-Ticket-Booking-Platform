import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate("/login")
  }

  // Close mobile menu whenever route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Prevent body scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  const navLinkClass = (path) =>
    `transition ${location.pathname === path
      ? "text-white"
      : "text-gray-300 hover:text-white"
    }`

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">

      {/* ========================================
          Desktop / Mobile Header
      ======================================== */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 md:py-5 flex items-center justify-between">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2 relative z-50"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold text-lg">
            E
          </div>

          <span className="text-xl sm:text-2xl font-bold tracking-tight">
            EventX
          </span>
        </Link>


        {/* ========================================
            Desktop Navigation
        ======================================== */}

        <div className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium">

          <Link
            to="/"
            className={navLinkClass("/")}
          >
            Home
          </Link>

          <Link
            to="/events"
            className={navLinkClass("/events")}
          >
            Events
          </Link>


          {/* Normal User */}

          {isAuthenticated && user?.role === "user" && (
            <>
              <Link
                to="/my-bookings"
                className="text-gray-300 hover:text-white transition"
              >
                My Bookings
              </Link>

              <Link
                to="/profile"
                className="text-gray-300 hover:text-white transition"
              >
                Profile
              </Link>
            </>
          )}


          {/* Organizer */}

          {isAuthenticated && user?.role === "organizer" && (
            <>
              <Link
                to="/organizer/dashboard"
                className={navLinkClass(
                  "/organizer/dashboard"
                )}
              >
                Dashboard
              </Link>

              <Link
                to="/organizer/events"
                className={navLinkClass(
                  "/organizer/events"
                )}
              >
                My Events
              </Link>
            </>
          )}


          {/* Admin */}

          {isAuthenticated && user?.role === "admin" && (
            <Link
              to="/admin/dashboard"
              className={navLinkClass(
                "/admin/dashboard"
              )}
            >
              Admin Dashboard
            </Link>
          )}

        </div>


        {/* ========================================
            Desktop Right Side
        ======================================== */}

        <div className="hidden md:flex items-center gap-4">

          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-white hover:text-gray-300 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-gray-200 transition"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="hidden lg:block text-sm text-gray-400">
                Hi,{" "}
                <span className="text-white font-medium">
                  {user?.name}
                </span>
              </span>

              <button
                type="button"
                onClick={handleLogout}
                className="px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </>
          )}

        </div>


        {/* ========================================
            Mobile Menu Button
        ======================================== */}

        <button
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          className="md:hidden relative z-50 w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 transition"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen
                ? "translate-y-2 rotate-45"
                : ""
              }`}
          />

          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen
                ? "opacity-0"
                : "opacity-100"
              }`}
          />

          <span
            className={`block w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen
                ? "-translate-y-2 -rotate-45"
                : ""
              }`}
          />
        </button>

      </div>


      {/* ========================================
          Mobile Menu Overlay
      ======================================== */}

      <div
        className={`md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setMenuOpen(false)}
      />


      {/* ========================================
          Mobile Menu
      ======================================== */}

      <div
        className={`md:hidden fixed top-0 right-0 h-screen w-[85%] max-w-sm bg-[#0b0b0b] border-l border-white/10 shadow-2xl transition-transform duration-300 ease-out ${menuOpen
            ? "translate-x-0"
            : "translate-x-full"
          }`}
      >

        <div className="pt-24 px-6 pb-8 h-full flex flex-col">

          {/* Mobile Navigation */}

          <div className="space-y-2">

            <Link
              to="/"
              className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname === "/"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
            >
              Home
            </Link>

            <Link
              to="/events"
              className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname === "/events"
                  ? "bg-white text-black"
                  : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`}
            >
              Events
            </Link>


            {/* User */}

            {isAuthenticated &&
              user?.role === "user" && (
                <Link
                  to="/my-bookings"
                  className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname ===
                      "/my-bookings"
                      ? "bg-white text-black"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  My Bookings
                </Link>
              )}


            {/* Organizer */}

            {isAuthenticated &&
              user?.role === "organizer" && (
                <>
                  <Link
                    to="/organizer/dashboard"
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname ===
                        "/organizer/dashboard"
                        ? "bg-white text-black"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/organizer/events"
                    className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname ===
                        "/organizer/events"
                        ? "bg-white text-black"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    My Events
                  </Link>
                </>
              )}


            {/* Admin */}

            {isAuthenticated &&
              user?.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  className={`block px-4 py-3.5 rounded-xl text-base font-medium transition ${location.pathname ===
                      "/admin/dashboard"
                      ? "bg-white text-black"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  Admin Dashboard
                </Link>
              )}

          </div>


          {/* Divider */}

          <div className="border-t border-white/10 my-8" />


          {/* Mobile Account Section */}

          <div className="mt-auto">

            {isAuthenticated ? (
              <div>

                {/* User Info */}

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-4">

                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Signed in as
                  </p>

                  <p className="text-white font-medium mt-1 truncate">
                    {user?.name}
                  </p>

                  <p className="text-xs text-gray-500 mt-1 capitalize">
                    {user?.role}
                  </p>

                </div>


                {/* Logout */}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  Logout
                </button>

              </div>
            ) : (
              <div className="space-y-3">

                <Link
                  to="/login"
                  className="block w-full text-center py-3.5 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="block w-full text-center py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
                >
                  Create Account
                </Link>

              </div>
            )}

          </div>

        </div>

      </div>

    </nav>
  )
}

export default Navbar