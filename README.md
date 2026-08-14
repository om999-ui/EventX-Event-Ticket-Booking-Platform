# 🎟️ EventX – Event Ticket Booking Platform

EventX is a full stack event ticket booking platform where users can discover events, search and filter events, book tickets, and make secure online payments using Razorpay.

The platform also provides dedicated dashboards for organizers and administrators to manage events, bookings, approvals, and ticket sales.

## 🌐 Live Demo

Frontend: 
https://event-x-event-ticket-booking-platfo.vercel.app/

**Backend API:**  
https://eventx-backend-mcoj.onrender.com/

**GitHub:**  
https://github.com/om999-ui/EventX-Event-Ticket-Booking-Platform

---

## ✨ Features

### 👤 User

- User registration and login
- JWT-based authentication
- Browse available events
- Search events
- Filter events by:
  - Category
  - Location
- View detailed event information
- Select ticket quantity
- Online ticket booking
- Razorpay payment integration
- View booking history
- View booked event details
- Responsive user profile

### 🎫 Event Booking

- Event details page
- Ticket availability tracking
- Dynamic ticket quantity selection
- Automatic total price calculation
- Razorpay checkout integration
- Payment verification
- Booking confirmation
- Digital booking information

### 🧑‍💼 Organizer

- Organizer dashboard
- Create events
- Edit events
- Delete events
- View created events
- View ticket sales
- View available tickets
- View bookings
- Track total revenue
- Event approval status

### 🛡️ Admin

- Admin dashboard
- Manage platform events
- Review organizer events
- Approve or reject events
- Manage platform activity

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Tailwind CSS
- Axios
- JavaScript

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Razorpay API

### Database

- MongoDB Atlas

### Authentication

- JSON Web Tokens (JWT)
- Password hashing with bcryptjs

### Payment

- Razorpay

### Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

---

## 📁 Project Structure

```text
EventX/
│
├── client/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md