# Student Management System (Full-Stack MERN)

A full-stack **Student Management System** with a Node.js + Express + MongoDB backend (`server/`) and a React.js (Vite) frontend (`client/`), featuring JWT authentication, role-based access control (`admin` and `student`), CRUD operations, search, filtering, and sorting.

---

## Project Structure

```text
Student management/
├── server/                 # Backend API (Node.js, Express, MongoDB, Mongoose)
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── studentController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── role.js
│   ├── models/
│   │   ├── Student.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── studentRoutes.js
│   ├── scripts/
│   │   └── seedAdmin.js
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── client/                 # Frontend UI (React.js + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthForm.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StudentDetailModal.jsx
│   │   │   └── StudentModal.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

---

## Local Development Setup

### 1. Start Backend (`server/`)

```bash
cd server
npm install
# Configure server/.env (see server/.env.example)
npm run seed   # Create initial admin account
npm run dev    # Starts API at http://localhost:3000
```

### 2. Start Frontend (`client/`)

Open a second terminal:

```bash
cd client
npm install
npm run dev    # Starts React app at http://localhost:5173
```

`client/vite.config.js` proxies `/api/*` requests to `http://localhost:3000` during local development.

---

## Deploying on Render

1. **Backend (`server/`):**
   - Create a **Web Service** on Render connected to this GitHub repo.
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`.

2. **Frontend (`client/`):**
   - Create a **Static Site** on Render connected to this GitHub repo.
   - **Root Directory:** `client`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
   - **Environment Variable:** `VITE_API_URL=https://<your-backend-service>.onrender.com`
