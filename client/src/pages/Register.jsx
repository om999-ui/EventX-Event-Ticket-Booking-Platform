import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { registerUser } from "../services/authService"

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")

    if (!name || !email || !password) {
      setError("Please fill in all fields")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    try {
      setLoading(true)

      const data = await registerUser({
        name,
        email,
        password,
      })

      console.log("Registration successful:", data)

      // Go to login after successful registration
      navigate("/login")

    } catch (error) {
      console.error("Registration error:", error)

      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md">

        {/* Heading */}

        <h1 className="text-4xl font-bold text-center">
          Create your account
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Join EventX today
        </p>


        {/* Error */}

        {error && (
          <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
            <p className="text-red-400 text-sm">
              {error}
            </p>
          </div>
        )}


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5"
        >

          {/* Name */}

          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-white/30"
          />


          {/* Email */}

          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-white/30"
          />


          {/* Password */}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 outline-none focus:border-white/30"
          />


          {/* Submit */}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

        </form>


        {/* Login */}

        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-white font-semibold hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Register