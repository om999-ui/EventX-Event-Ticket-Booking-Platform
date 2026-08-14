import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/layout/Navbar"

import Home from "./pages/Home"
import Events from "./pages/Events"
import EventDetails from "./pages/EventDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import MyBookings from "./pages/MyBookings"
import Booking from "./pages/Booking"
import Ticket from "./pages/Ticket"

import OrganizerDashboard from "./pages/OrganizerDashboard"
import OrganizerCreateEvent from "./pages/OrganizerCreateEvent"
import OrganizerEvents from "./pages/OrganizerEvents"
import OrganizerEditEvent from "./pages/OrganizerEditEvent"
import OrganizerEventBookings from "./pages/OrganizerEventBookings"

import AdminDashboard from "./pages/AdminDashboard"
import ProtectedRoute from "./components/auth/ProtectedRoute"
import NavigationProgress from "./components/layout/NavigationProgress"
import { ToastProvider } from "./context/ToastContext"
import Profile from "./pages/Profile"

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>

        <Navbar />
        <NavigationProgress />
        <Routes>

          {/* ========================================
            Public Routes
        ======================================== */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/events/:id"
            element={<EventDetails />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* ========================================
            User Routes
        ======================================== */}

          <Route
            path="/events/:id/book"
            element={<Booking />}
          />

          <Route
            path="/my-bookings"
            element={<MyBookings />}
          />

          <Route
            path="/my-bookings/:bookingId"
            element={<Ticket />}
          />

          <Route path="/profile" element={<Profile />} />

          {/* ========================================
            Organizer Routes
        ======================================== */}

          <Route
            path="/organizer/dashboard"
            element={
              <ProtectedRoute roles={["organizer"]}>
                <OrganizerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/organizer/events"
            element={
              <ProtectedRoute roles={["organizer"]}>
                <OrganizerEvents />
              </ProtectedRoute>
            }
          />

          <Route
            path="/organizer/events/create"
            element={
              <ProtectedRoute roles={["organizer"]}>
                <OrganizerCreateEvent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/organizer/events/:id/edit"
            element={
              <ProtectedRoute roles={["organizer"]}>
                <OrganizerEditEvent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/organizer/events/:id/bookings"
            element={
              <ProtectedRoute roles={["organizer"]}>
                <OrganizerEventBookings />
              </ProtectedRoute>
            }
          />


          {/* ========================================
            Admin Routes
        ======================================== */}

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>

      </BrowserRouter>
    </ToastProvider>
  )
}

export default App