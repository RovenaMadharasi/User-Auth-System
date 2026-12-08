# MERN Stack User Authentication System

A full-stack user authentication application built using the MERN stack, featuring secure user registration, login, JWT-based authentication, protected routes, and password recovery through email verification.

## 🌐 Live Demo

- **Frontend:** https://authapp-frontend-two.vercel.app
- **Backend:** https://user-auth-system-o6g6.onrender.com

## 📌 About the Project

This project is a full-stack User Authentication System developed using MongoDB, Express.js, React.js, and Node.js.

It provides a secure and user-friendly authentication workflow that allows users to create accounts, log in, access protected pages, and recover forgotten passwords through email-based password reset functionality.

The application uses JWT for authentication, bcrypt for password hashing, MongoDB Atlas for data storage, and Brevo for transactional email delivery.

## ✨ Features

- **User Registration:** Create an account with name, email, and password.
- **User Login:** Authenticate users using registered credentials.
- **Password Hashing:** Secure password storage using bcrypt.
- **JWT Authentication:** Token-based authentication for user sessions.
- **Protected Routes:** Restrict access to authenticated users.
- **Forgot Password:** Request a password reset through email.
- **Password Reset:** Reset passwords using time-limited, single-use reset tokens.
- **Email Notifications:** Send welcome and password-reset emails using Brevo.
- **User Profile:** View authenticated user information.
- **Logout:** End the frontend authentication session.
- **Responsive UI:** User-friendly interface for different screen sizes.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Formik
- Yup
- React Toastify
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Brevo Transactional Email API

### Database
- MongoDB Atlas

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting

## 🏗️ Project Structure

```text
user-authentication-system/
│
├── ua_frnt/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
├── ua_back/
│   ├── controllers/
│   ├── database/
│   ├── middleware/
│   ├── models/
│   ├── routers/
│   ├── services/
│   ├── .env
│   ├── index.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/RovenaMadharasi/User-Auth-System.git
cd user-authentication-system
```

### 2. Backend Setup

```bash
cd ua_back
npm install
```

Create a `.env` file inside `ua_back`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173

BREVO_API_KEY=your_brevo_api_key
EMAIL_FROM=your_verified_sender_email
EMAIL_FROM_NAME=AuthApp
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal:

```bash
cd ua_frnt
npm install
```

Create a `.env` file inside `ua_frnt`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new user |
| POST | `/login` | Authenticate a user |
| POST | `/forgot-password` | Request password reset |
| POST | `/reset-password/:token` | Reset user password |
| GET | `/profile` | Retrieve authenticated user profile |
| POST | `/logout` | Logout endpoint |

## 🔐 Security Implementation

- Passwords are hashed using bcrypt before storage.
- JWT tokens are used to authenticate protected API requests.
- Authentication middleware verifies incoming JWT tokens.
- Password-reset tokens are hashed before being stored in the database.
- Password-reset tokens have a limited validity period of 15 minutes.
- Environment variables are used to protect sensitive configuration and credentials.

## 🚀 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Email Service:** Brevo

The frontend communicates with the deployed backend through environment-based API configuration.

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Developing full-stack applications using the MERN stack.
- Implementing RESTful APIs.
- Integrating frontend and backend services.
- Working with MongoDB Atlas and Mongoose.
- Implementing JWT-based authentication and protected routes.
- Handling password hashing and password recovery.
- Integrating third-party transactional email services.
- Deploying full-stack applications using Vercel and Render.

## Author

**Rovena Madharasi**
