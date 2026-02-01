# 🛒 Full-Stack E-Commerce Web App (MERN)

A modern, full-stack **e-commerce web application** built using the **MERN stack**, featuring a customer-facing storefront, a secure admin panel, and a scalable backend API.  
The app supports online payments via **Stripe** and **Razorpay**, with a clean and responsive UI powered by **Tailwind CSS**.

---

## 🌐 Live Demo
> ℹ️ The frontend and admin panel are deployed separately on Vercel and communicate with the backend API via REST.

| Service | URL |
|------|-----|
| Frontend | https://e-commerce-frontend-nine-sable.vercel.app |
| Admin Panel | https://e-commerce-admin-seven-nu.vercel.app |
| Backend API | https://e-commerce-backend-ruby-alpha.vercel.app |


---

## 🚀 Tech Stack

### Frontend
- React
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Payments
- Stripe (Card payments)
- Razorpay (UPI / cards / local payments)

### Other Tools
- JWT Authentication
- RESTful APIs
- Environment-based configuration
- Git & GitHub

---

## 🧩 Project Structure

├── frontend/ # Customer-facing web app
├── admin/ # Admin dashboard
├── backend/ # Express + MongoDB API
└── README.md

---

## ✨ Features

### 🛍️ User / Frontend
- Browse products
- Product filtering & categories
- Add to cart
- Secure checkout
- Online payments (Stripe / Razorpay)
- Responsive design (mobile-friendly)

### 🧑‍💼 Admin Panel
- Admin authentication
- Add / edit / delete products
- Manage product images
- View and manage orders
- Control product categories

### 🔐 Backend
- REST API architecture
- JWT-based authentication
- Secure payment intent handling
- Order & product management
- Environment variable protection

---

## 💳 Payment Integration

This app supports **multiple payment gateways**:

- **Stripe** – International card payments
- **Razorpay** – UPI, cards, and regional payment methods

> ⚠️ API keys are stored securely using environment variables and are **never committed** to the repository.

---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret