# Student Management System Backend API

A complete RESTful backend API for managing student records with JWT-based authentication, role-based access control (`admin` and `student`), search, filtering, and sorting using Node.js, Express.js, MongoDB, and Mongoose.

---

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js (CommonJS)
- **Database:** MongoDB
- **ODM:** Mongoose
- **Password Hashing:** bcryptjs
- **Authentication:** JSON Web Token (`jsonwebtoken`)
- **Environment Config:** dotenv
- **API Testing:** Postman

---

## Project Folder Structure

```text
StudentManagement/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── studentController.js
├── middleware/
│   ├── auth.js
│   └── role.js
├── models/
│   ├── Student.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   └── studentRoutes.js
├── scripts/
│   └── seedAdmin.js
├── .env
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

---

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. MongoDB Setup

Make sure MongoDB is installed and running locally on `mongodb://127.0.0.1:27017`, or provide your MongoDB Atlas connection string in `.env`.

Database name used: `student_management`

### 3. Environment Configuration

Copy `.env.example` to `.env` (if `.env` does not already exist) and update the values as needed:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/student_management
JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=1d
ADMIN_NAME=System Admin
ADMIN_EMAIL=admin@studentmgmt.com
ADMIN_PASSWORD=Admin@1234
```

### 4. Seed the Initial Admin Account

Public registration (`/api/auth/register`) only creates `student` accounts. To create the initial `admin` account securely, run:

```bash
npm run seed
```

### 5. Start the Server

Development mode (with `nodemon`):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The server runs on `http://localhost:3000`.

---

## Authentication & Authorization Overview

1. **JWT Authentication (`middleware/auth.js`):**
   - Every `/api/students` route requires an `Authorization: Bearer <token>` header.
   - Tokens are signed with `JWT_SECRET` and contain `{ id, email, role }`.
   - Missing, invalid, or expired tokens return `401 Unauthorized`.

2. **Role-Based Authorization (`middleware/role.js`):**
   - **`admin`:** Can create (`POST`), view (`GET`), update (`PUT`), and delete (`DELETE`) students.
   - **`student`:** Can view all students (`GET /api/students`) and view individual students (`GET /api/students/:id`). Attempting `POST`, `PUT`, or `DELETE` returns `403 Forbidden`.

---

## API Endpoints

### Authentication

| Method | Endpoint             | Access | Description                        |
| ------ | -------------------- | ------ | ---------------------------------- |
| POST   | `/api/auth/register` | Public | Register a new `student` account   |
| POST   | `/api/auth/login`    | Public | Login and receive a JWT token      |

### Student Management (Protected)

| Method | Endpoint            | Roles Allowed      | Description                                   |
| ------ | ------------------- | ------------------ | --------------------------------------------- |
| POST   | `/api/students`     | `admin`            | Create a new student record                   |
| GET    | `/api/students`     | `admin`, `student` | Get all students (supports filters & sorting) |
| GET    | `/api/students/:id` | `admin`, `student` | Get a single student by MongoDB ObjectId      |
| PUT    | `/api/students/:id` | `admin`            | Update a student record                       |
| DELETE | `/api/students/:id` | `admin`            | Delete a student record                       |

### Query Parameters for `GET /api/students`

All filters can be combined in a single request:

- `city` — Filter by city (e.g., `?city=Patna`)
- `department` — Filter by department (e.g., `?department=CSE`)
- `minMarks` — Marks strictly greater than value using `$gt` (e.g., `?minMarks=80`)
- `minAge` & `maxAge` — Age range using `$gte` and `$lte` (e.g., `?minAge=18&maxAge=25`)
- `sort` — Sort by marks (`asc` or `desc`, e.g., `?sort=desc`)

Combined example:
`GET /api/students?city=Patna&department=CSE&minMarks=75&minAge=18&maxAge=25&sort=desc`

---

## Postman Testing Guide

Base URL: `http://localhost:3000`

### 1. Register a Student
- **Method & URL:** `POST http://localhost:3000/api/auth/register`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{
  "name": "Aarav Kumar",
  "email": "aarav@example.com",
  "password": "Password123"
}
```
- **Expected Response (`201 Created`):**
```json
{
  "success": true,
  "message": "User registered successfully.",
  "user": {
    "id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "Aarav Kumar",
    "email": "aarav@example.com",
    "role": "student"
  }
}
```

### 2. Login as a Student
- **Method & URL:** `POST http://localhost:3000/api/auth/login`
- **Body:**
```json
{
  "email": "aarav@example.com",
  "password": "Password123"
}
```
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Login successful.",
  "token": "<STUDENT_JWT_TOKEN>",
  "user": {
    "id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "Aarav Kumar",
    "email": "aarav@example.com",
    "role": "student"
  }
}
```

### 3. Login as an Admin
- **Method & URL:** `POST http://localhost:3000/api/auth/login`
- **Body:**
```json
{
  "email": "admin@studentmgmt.com",
  "password": "Admin@1234"
}
```
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Login successful.",
  "token": "<ADMIN_JWT_TOKEN>",
  "user": {
    "id": "665f1a2b3c4d5e6f7a8b9c01",
    "name": "System Admin",
    "email": "admin@studentmgmt.com",
    "role": "admin"
  }
}
```

### 4. Generate and Copy JWT Token in Postman
1. Copy the `token` string from the login response.
2. In Postman, open the **Authorization** tab for your request.
3. Set **Type** to **Bearer Token** and paste the token into the **Token** field (or set header `Authorization: Bearer <TOKEN>`).

### 5. Add a Student as Admin
- **Method & URL:** `POST http://localhost:3000/api/students`
- **Authorization:** Bearer `<ADMIN_JWT_TOKEN>`
- **Body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@college.edu",
  "age": 20,
  "marks": 88,
  "city": "Patna",
  "department": "CSE"
}
```
- **Expected Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Student created successfully.",
  "data": {
    "_id": "665f1b4c3c4d5e6f7a8b9c11",
    "name": "Priya Sharma",
    "email": "priya@college.edu",
    "age": 20,
    "marks": 88,
    "city": "Patna",
    "department": "CSE",
    "createdAt": "2026-11-28T10:50:00.000Z",
    "updatedAt": "2026-11-28T10:50:00.000Z",
    "__v": 0
  }
}
```

### 6. Retrieve All Students
- **Method & URL:** `GET http://localhost:3000/api/students`
- **Authorization:** Bearer `<ADMIN_JWT_TOKEN>` or `<STUDENT_JWT_TOKEN>`
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "665f1b4c3c4d5e6f7a8b9c11",
      "name": "Priya Sharma",
      "email": "priya@college.edu",
      "age": 20,
      "marks": 88,
      "city": "Patna",
      "department": "CSE"
    }
  ]
}
```

### 7. Retrieve a Student by ID
- **Method & URL:** `GET http://localhost:3000/api/students/<STUDENT_ID>`
- **Authorization:** Bearer `<ADMIN_JWT_TOKEN>` or `<STUDENT_JWT_TOKEN>`
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "_id": "665f1b4c3c4d5e6f7a8b9c11",
    "name": "Priya Sharma",
    "email": "priya@college.edu",
    "age": 20,
    "marks": 88,
    "city": "Patna",
    "department": "CSE"
  }
}
```

### 8. Update a Student as Admin
- **Method & URL:** `PUT http://localhost:3000/api/students/<STUDENT_ID>`
- **Authorization:** Bearer `<ADMIN_JWT_TOKEN>`
- **Body:**
```json
{
  "marks": 92,
  "city": "Delhi"
}
```
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student updated successfully.",
  "data": {
    "_id": "665f1b4c3c4d5e6f7a8b9c11",
    "name": "Priya Sharma",
    "email": "priya@college.edu",
    "age": 20,
    "marks": 92,
    "city": "Delhi",
    "department": "CSE"
  }
}
```

### 9. Delete a Student as Admin
- **Method & URL:** `DELETE http://localhost:3000/api/students/<STUDENT_ID>`
- **Authorization:** Bearer `<ADMIN_JWT_TOKEN>`
- **Expected Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Student deleted successfully.",
  "data": {
    "_id": "665f1b4c3c4d5e6f7a8b9c11",
    "name": "Priya Sharma",
    "email": "priya@college.edu",
    "age": 20,
    "marks": 92,
    "city": "Delhi",
    "department": "CSE"
  }
}
```

### 10. Search Students by City
- **Method & URL:** `GET http://localhost:3000/api/students?city=Patna`
- **Authorization:** Bearer `<TOKEN>`

### 11. Filter by Department
- **Method & URL:** `GET http://localhost:3000/api/students?department=CSE`
- **Authorization:** Bearer `<TOKEN>`

### 12. Filter by Marks (`minMarks`)
- **Method & URL:** `GET http://localhost:3000/api/students?minMarks=80`
- **Authorization:** Bearer `<TOKEN>`

### 13. Filter by Age Range (`minAge` & `maxAge`)
- **Method & URL:** `GET http://localhost:3000/api/students?minAge=18&maxAge=25`
- **Authorization:** Bearer `<TOKEN>`

### 14. Sort Marks in Ascending and Descending Order
- **Ascending:** `GET http://localhost:3000/api/students?sort=asc`
- **Descending:** `GET http://localhost:3000/api/students?sort=desc`
- **Authorization:** Bearer `<TOKEN>`

### 15. Verify Student Cannot Create a Student (`403 Forbidden`)
- **Method & URL:** `POST http://localhost:3000/api/students`
- **Authorization:** Bearer `<STUDENT_JWT_TOKEN>`
- **Body:** Any valid student JSON
- **Expected Response (`403 Forbidden`):**
```json
{
  "success": false,
  "message": "Forbidden. Access restricted to: admin."
}
```

### 16. Verify Student Cannot Update or Delete (`403 Forbidden`)
- **Update:** `PUT http://localhost:3000/api/students/<STUDENT_ID>` with `<STUDENT_JWT_TOKEN>`
- **Delete:** `DELETE http://localhost:3000/api/students/<STUDENT_ID>` with `<STUDENT_JWT_TOKEN>`
- **Expected Response (`403 Forbidden`):**
```json
{
  "success": false,
  "message": "Forbidden. Access restricted to: admin."
}
```
