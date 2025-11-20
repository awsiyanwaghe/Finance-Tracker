# MERN Finance Tracker

A full-stack finance tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js). Features JWT authentication, OTP verification, transaction management, and a responsive UI.

## Features

- **User Authentication**
  - Sign up / Sign in with JWT
  - Forgot password with OTP verification via email
  - Change password functionality
  - Protected routes

- **Transaction Management**
  - Add, edit, delete transactions
  - Categorize as income or expense
  - Filter transactions by type, date range, amount
  - Pagination and sorting
  - Financial summary dashboard

- **Security**
  - Password hashing with bcrypt
  - JWT token-based authentication
  - OTP hashing and expiration
  - Input validation and error handling

## Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- nodemailer for email service
- Joi for validation

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- React Router v6 for routing
- Axios for API calls
- Context API for state management

## Project Structure
