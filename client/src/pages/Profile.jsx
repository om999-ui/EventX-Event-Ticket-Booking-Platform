import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16">

        {/* Header */}

        <div className="mb-7 sm:mb-8">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Account
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-3">
            My Profile
          </h1>

          <p className="text-gray-400 mt-3 text-sm sm:text-base leading-relaxed">
            View your account information and bookings.
          </p>

        </div>


        {/* Profile Card */}

        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 overflow-hidden">

          {/* Profile Header */}

          <div className="p-5 sm:p-7 md:p-8 border-b border-white/10">

            <div className="flex flex-col xs:flex-row sm:flex-row sm:items-center gap-4 sm:gap-5">

              {/* Avatar */}

              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-black flex items-center justify-center text-2xl sm:text-3xl font-bold shrink-0">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>


              {/* User Information */}

              <div className="min-w-0">

                <h2 className="text-xl sm:text-2xl font-bold break-words">
                  {user?.name || "User"}
                </h2>

                <p className="text-gray-400 mt-1 text-sm sm:text-base break-all">
                  {user?.email || "No email available"}
                </p>

              </div>

            </div>

          </div>


          {/* Account Information */}

          <div className="p-5 sm:p-7 md:p-8">

            <h3 className="text-lg font-semibold">
              Account Information
            </h3>


            <div className="mt-5 sm:mt-6 space-y-5">

              {/* Name */}

              <div>

                <p className="text-xs text-gray-500">
                  Full Name
                </p>

                <p className="text-gray-200 mt-1 text-sm sm:text-base break-words">
                  {user?.name || "Not available"}
                </p>

              </div>


              {/* Email */}

              <div>

                <p className="text-xs text-gray-500">
                  Email Address
                </p>

                <p className="text-gray-200 mt-1 text-sm sm:text-base break-all">
                  {user?.email || "Not available"}
                </p>

              </div>


              {/* Role */}

              <div>

                <p className="text-xs text-gray-500">
                  Account Type
                </p>

                <span className="inline-block mt-2 px-3 py-1.5 rounded-full bg-white/10 text-xs sm:text-sm text-gray-300 capitalize">
                  {user?.role || "user"}
                </span>

              </div>

            </div>


            {/* Quick Actions */}

            <div className="border-t border-white/10 mt-7 sm:mt-8 pt-7 sm:pt-8">

              <h3 className="text-lg font-semibold">
                Quick Actions
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 sm:mt-5">

                <Link
                  to="/my-bookings"
                  className="w-full text-center py-3.5 sm:py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition text-sm sm:text-base"
                >
                  My Bookings
                </Link>

                <Link
                  to="/events"
                  className="w-full text-center py-3.5 sm:py-3 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition text-sm sm:text-base"
                >
                  Explore Events
                </Link>

              </div>

            </div>


            {/* Logout */}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full mt-5 sm:mt-6 py-3.5 sm:py-3 rounded-xl border border-red-500/20 text-red-400 font-semibold hover:bg-red-500/10 transition text-sm sm:text-base"
            >
              Logout
            </button>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Profile