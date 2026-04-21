# 🚌 BusMS — Bus Management System

Full-stack bus booking platform: **React.js** + **Node.js/Express** + **PostgreSQL**

## 📁 Project Structure

```
bus-management-system/
├── backend/
│   ├── server.js                  ← Express entry point
│   ├── .env.example               ← Copy to .env and fill in
│   ├── package.json
│   ├── config/
│   │   └── db.js                  ← PostgreSQL connection pool
│   ├── middleware/
│   │   ├── auth.js                ← JWT verify + isAdmin guard
│   │   └── errorHandler.js
│   └── routes/
│       ├── authRoutes.js          ← POST /register, /login
│       ├── busRoutes.js           ← CRUD /buses
│       ├── routeRoutes.js         ← CRUD /routes
│       ├── scheduleRoutes.js      ← CRUD /schedules
│       ├── bookingRoutes.js       ← POST/GET/DELETE /bookings
│       ├── paymentRoutes.js       ← POST /payments
│       └── alertRoutes.js         ← GET/PUT /alerts
│
├── frontend/
│   ├── package.json
│   └── src/
│       ├── App.js                 ← Router + AuthProvider
│       ├── App.css                ← Global styles + design tokens
│       ├── index.js
│       ├── context/
│       │   └── AuthContext.js     ← useAuth() hook
│       ├── services/
│       │   └── api.js             ← All Axios API calls
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── Footer.js
│       │   ├── BusCard.js
│       │   └── SeatSelector.js
│       └── pages/
│           ├── Home.js
│           ├── Login.js
│           ├── Register.js
│           ├── SearchBus.js
│           ├── Booking.js
│           ├── Payment.js
│           ├── Ticket.js
│           ├── Dashboard.js
│           ├── AdminDashboard.js
│           ├── About.js
│           └── Contact.js
│
└── schema.sql                     ← PostgreSQL schema + seed data
```

## 🚀 Setup

### 1. Database
```bash
psql -U postgres -c "CREATE DATABASE bus_management;"
psql -U postgres -d bus_management -f schema.sql
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env       # Edit with your DB credentials
npm run dev                # Runs on http://localhost:5000
```

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env       # REACT_APP_API_URL=http://localhost:5000/api
npm start                  # Runs on http://localhost:3000
```

## 🔐 Demo Credentials
| Role      | Email                | Password |
|-----------|----------------------|----------|
| Passenger | john@example.com     | pass123  |
| Admin     | admin@busms.com      | pass123  |

## 📡 API Endpoints

| Method | Endpoint               | Auth   | Description            |
|--------|------------------------|--------|------------------------|
| POST   | /api/auth/register     | Public | Register new user      |
| POST   | /api/auth/login        | Public | Login → returns JWT    |
| GET    | /api/buses             | Public | List all buses         |
| POST   | /api/buses             | Admin  | Add bus                |
| PUT    | /api/buses/:id         | Admin  | Update bus             |
| DELETE | /api/buses/:id         | Admin  | Delete bus             |
| GET    | /api/routes            | Public | List routes            |
| POST   | /api/routes            | Admin  | Add route              |
| GET    | /api/schedules         | Public | Search schedules       |
| POST   | /api/schedules         | Admin  | Add schedule           |
| POST   | /api/bookings          | JWT    | Create booking         |
| GET    | /api/bookings/me       | JWT    | My bookings            |
| DELETE | /api/bookings/:id      | JWT    | Cancel booking         |
| POST   | /api/payments          | JWT    | Make payment           |
| GET    | /api/payments/history  | JWT    | Payment history        |
| GET    | /api/alerts            | JWT    | Notifications          |
| GET    | /api/admin/stats       | Admin  | Dashboard KPIs         |
# Travel-management-system
# busme
