const bcrypt = require("bcryptjs")

const User = require("../models/User")
const generateToken = require("../utils/generateToken")

// =========================
// Register User
// =========================

const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and password",
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      email,
    })

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    )

    // Create user
    // Public registration always creates a normal user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    })

    // Send response
    res.status(201).json({
      success: true,
      message: "User registered successfully",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },

      token: generateToken(user._id),
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Registration failed",
      error: error.message,
    })
  }
}


// =========================
// Login User
// =========================

const loginUser = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body

    // Validate
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      })
    }

    // Find user
    const user = await User.findOne({
      email,
    })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    // Compare password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    // Successful login
    res.status(200).json({
      success: true,
      message: "Login successful",

      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },

      token: generateToken(user._id),
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    })
  }
}


module.exports = {
  registerUser,
  loginUser,
}