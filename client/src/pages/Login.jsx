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
    setLoading(true)

    try {
      const data = await loginUser({
        email,
        password,
      })

      console.log("Login response:", data)

      // Save authentication data
      login(data)

      // Go to events page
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
  <div className="min-h-screen flex items-center justify-center px-6 pt-24">

    <div className="w-full max-w-md">

      {/* Heading */}

      <div className="text-center">

        <p className="text-sm uppercase tracking-[0.3em] text-gray-500">
          Welcome Back
        </p>

        <h1 className="text-4xl font-bold text-black mt-4">
          Login to EventX
        </h1>

        <p className="text-gray-500 mt-3">
          Access your account and manage your events.
        </p>

      </div>


      {/* Error */}

      {error && (
        <div className="mt-8 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
          {error}
        </div>
      )}


      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="mt-10 space-y-6"
      >

        {/* Email */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

        </div>


        {/* Password */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

        </div>


        {/* Button */}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>


      {/* Sign up */}

      <p className="text-center text-gray-500 mt-8">

        Don't have an account?{" "}

        <Link
          to="/register"
          className="text-black font-semibold hover:underline"
        >
          Sign Up
        </Link>

      </p>

    </div>

  </div>
)
}

export default Login