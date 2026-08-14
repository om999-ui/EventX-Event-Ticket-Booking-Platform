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

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      setError("Please fill in all fields.")
      return
    }

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters."
      )
      return
    }

    try {
      setLoading(true)

      const data = await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      })

      console.log(
        "Registration successful:",
        data
      )

      navigate("/login")
    } catch (error) {
      console.error(
        "Registration error:",
        error
      )

      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 sm:px-6 pt-24 pb-12">

      <main className="w-full max-w-md">

        {/* ========================================
            Header
        ======================================== */}

        <div className="text-center">

          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-gray-500">
            Get Started
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold mt-3">
            Create your account
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-3">
            Join EventX and discover amazing experiences.
          </p>

        </div>


        {/* ========================================
            Error
        ======================================== */}

        {error && (
          <div
            className="mt-7 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3"
            role="alert"
          >
            <p className="text-red-400 text-sm">
              {error}
            </p>
          </div>
        )}


        {/* ========================================
            Form
        ======================================== */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 sm:mt-10 space-y-5"
        >

          {/* Name */}

          <div>

            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Full name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              autoComplete="name"
              required
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-white/40 focus:bg-white/[0.12]"
            />

          </div>


          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Email address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              autoComplete="email"
              required
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-white/40 focus:bg-white/[0.12]"
            />

          </div>


          {/* Password */}

          <div>

            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="new-password"
              required
              minLength={6}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 outline-none transition focus:border-white/40 focus:bg-white/[0.12]"
            />

            <p className="text-xs text-gray-500 mt-2">
              Password must contain at least 6 characters.
            </p>

          </div>


          {/* Submit */}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[48px] py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="inline-flex items-center justify-center gap-2">

                <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />

                Creating Account...

              </span>
            ) : (
              "Create Account"
            )}
          </button>

        </form>


        {/* ========================================
            Login
        ======================================== */}

        <p className="text-center text-gray-400 text-sm sm:text-base mt-7 sm:mt-8">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-white font-semibold hover:underline"
          >
            Login
          </Link>

        </p>


        {/* ========================================
            Footer Note
        ======================================== */}

        <p className="text-center text-xs text-gray-600 mt-8">
          By creating an account, you can discover,
          book and manage your EventX experiences.
        </p>

      </main>

    </div>
  )
}

export default Register