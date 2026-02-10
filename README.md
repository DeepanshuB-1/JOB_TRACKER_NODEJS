# Job Application Tracker API

A RESTful backend API built with Node.js, Express, and MongoDB that allows users to securely track their job applications. The application uses JWT-based authentication and follows clean backend architecture with protected routes and proper authorization.

---

## 🚀 Features

- User registration and login
- JWT authentication using Bearer tokens
- Secure password hashing with bcrypt
- Protected routes using middleware
- CRUD operations for job applications
- Each job is linked to a specific user
- Authorization checks to prevent unauthorized access
- MongoDB database with Mongoose ODM
- Clean project structure (MVC pattern)
- Tested using Postman
- Database inspection using MongoDB Compass

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **JWT (JSON Web Tokens)**
- **bcryptjs**
- **dotenv**
- **nodemon**

---

## 📂 Project Structure

Job_Tracker/
│
├── config/
│ └── db.js
│
├── controllers/
│ ├── authController.js
│ └── jobController.js
│
├── middleware/
│ ├── authMiddleware.js
│ └── errorMiddleware.js
│
├── models/
│ ├── User.js
│ └── Job.js
│
├── routes/
│ ├── authRoutes.js
│ └── jobRoutes.js
│
├── utils/
│ └── generateToken.js
│
├── .env
├── server.js
└── README.md

---

## 🔐 Authentication Flow (JWT)

1. User registers or logs in
2. Server validates credentials
3. A JWT token is generated using the user ID
4. Token is sent to the client
5. Client sends token in every protected request as:

---

## 🔐 Authentication Flow (JWT)

1. User registers or logs in
2. Server validates credentials
3. A JWT token is generated using the user ID
4. Token is sent to the client
5. Client sends token in every protected request as:

6. Middleware verifies the token and attaches the user to the request

---

## 📌 API Endpoints

### Auth Routes

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user and get token |

---

### Job Routes (Protected)

| Method | Endpoint | Description |
|------|---------|-------------|
| POST | /api/jobs | Create a new job |
| GET | /api/jobs | Get all jobs for logged-in user |
| PUT | /api/jobs/:id | Update a job |
| DELETE | /api/jobs/:id | Delete a job |

All job routes require a valid JWT Bearer token.

How to Run Locally

Clone the repository

Install dependencies:

npm install

Start the server:

npm run dev

Server runs on:

http://localhost:5000