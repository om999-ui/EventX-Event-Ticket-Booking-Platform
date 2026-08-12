import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/layout/Navbar"

import Home from "./pages/Home"
import Events from "./pages/Events"
import EventDetails from "./pages/EventDetails"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Checkout from "./pages/Checkout"
import MyBookings from "./pages/MyBookings"
import OrganizerDashboard from "./pages/OrganizerDashboard"
import AdminDashboard from "./pages/AdminDashboard"
import Booking from "./pages/Booking"
import Ticket from "./pages/Ticket"
import CreateEvent from "./pages/CreateEvent"
import EditEvent from "./pages/EditEvent"
import OrganizerBookings from "./pages/OrganizerBookings"

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/events" element={<Events />} />

        <Route
          path="/events/:id"
          element={<EventDetails />}
        />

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

        <Route
          path="/organizer/dashboard"
          element={<OrganizerDashboard />}
        />

        <Route
          path="/organizer/events/create"
          element={<CreateEvent />}
        />
        <Route
          path="/organizer/events/:id/edit"
          element={<EditEvent />}
        />

        <Route
          path="/organizer/events/:id/bookings"
          element={<OrganizerBookings />}
        />
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

        <Route
          path="/organizer"
          element={<OrganizerDashboard />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App