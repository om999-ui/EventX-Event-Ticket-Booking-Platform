import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { loginUser } from "../services/authService"
import { useAuth } from "../context/AuthContext"

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.")
      return
    }

    try {
      setLoading(true)

      const data = await loginUser({
        email,
        password,
      })

      console.log("Login response:", data)

      // Save authentication data
      login(data)

      // Redirect to events
      navigate("/events")
    } catch (error) {
      console.error("Login error:", error)

      setError(
        error.response?.data?.message ||
          "Login failed. Please check your email and password."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 sm:px-6 pt-24 pb-12">

      <main className="w-full max-w-md">

        {/* ========================================
            Header
        ======================================== */}

        <div className="text-center">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Welcome Back
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-black mt-3 sm:mt-4">
            Login to EventX
          </h1>

          <p className="text-gray-500 text-sm sm:text-base mt-3 px-2">
            Access your account and manage your events.
          </p>

        </div>


        {/* ========================================
            Error
        ======================================== */}

        {error && (
          <div
            className="mt-7 sm:mt-8 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm"
            role="alert"
          >
            {error}
          </div>
        )}


        {/* ========================================
            Form
        ======================================== */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 sm:mt-10 space-y-5 sm:space-y-6"
        >

          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            />

          </div>


          {/* Password */}

          <div>

            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            />

          </div>


          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center gap-2">

                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />

                Logging in...

              </span>
            ) : (
              "Login"
            )}
          </button>

        </form>


        {/* ========================================
            Sign Up
        ======================================== */}

        <p className="text-center text-gray-500 text-sm sm:text-base mt-7 sm:mt-8">

          Don't have an account?{" "}

          <Link
            to="/register"
            className="text-black font-semibold hover:underline"
          >
            Sign Up
          </Link>

        </p>

      </main>

    </div>
  )
}

export default Login