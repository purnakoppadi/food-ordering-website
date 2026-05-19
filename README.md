# 🍔 FoodieExpress — Full Stack Food Ordering Website

A complete food ordering website built with **React**, **Node.js/Express**, and **MySQL**.

## Tech Stack

| Layer      | Technology                     |
|------------|-------------------------------|
| Frontend   | React (Vite), CSS, React Router |
| Backend    | Node.js, Express.js           |
| Database   | MySQL (via XAMPP)             |
| Auth       | JWT (JSON Web Tokens)         |

## Features

- ✅ User Authentication (Signup, Login, JWT)
- ✅ Food Menu with Categories & Search
- ✅ Cart System (Add, Remove, Update Quantity)
- ✅ Order Placement & History
- ✅ Admin Panel (Manage Food Items & Orders)

## Project Structure

```
FOOD ORDERING WEBSITE/
├── backend/          # Express API server
│   ├── config/       # Database connection
│   ├── controllers/  # Business logic
│   ├── middleware/    # JWT auth middleware
│   ├── routes/       # API route definitions
│   ├── .env          # Environment variables
│   └── server.js     # Entry point
│
├── frontend/         # React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context (state)
│   │   ├── services/    # API helper (Axios)
│   │   ├── styles/      # CSS files
│   │   └── App.jsx      # Main app with routing
│   └── index.html
│
└── README.md
```

## How to Run

### Prerequisites
- Node.js (v18+)
- XAMPP (MySQL running on port 3306)

### 1. Setup Database
1. Open XAMPP → Start MySQL
2. Open phpMyAdmin
3. Go to SQL tab → Paste contents of `backend/database_setup.sql` → Click Go

### 2. Start Backend
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

### 3. Start Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: https://food-ordering-website-psi-opal.vercel.app/

## Default Admin Login
- **Email:** admin@foodie.com
- **Password:** admin123
