# BlogApp - Premium Full-Stack MERN Blogging Platform

A state-of-the-art, full-stack MERN blogging application featuring secure user registration/login, comprehensive article CRUD operations, protected API routes, strict backend ownership-based authorization, user profile stats, and a highly polished responsive UI.

---

## 🌟 Key Features

### 1. Authentication & Security
* **User Registration:** Signup with Name, Email, Password, and Password Confirmation validation.
* **Secure Login:** Validate user credentials with password hashing (`bcrypt`) and issue signed JSON Web Tokens (JWT).
* **Persistent Session State:** Maintain user login status using React Context and browser `localStorage`. Active sessions are preserved on page reload.

### 2. Authorization & Safety
* **Strict Backend Verification:** The backend verifies JWT ownership before permitting any `PUT` (edit) or `DELETE` (removal) requests on blogs. Restricting access blocks API tempering tools.
* **Conditional UI rendering:** Edit and Delete options are visible only to the original author of the blog.

### 3. Comprehensive Blog CRUD
* **Create Blog:** Discretionary dashboard form to publish new articles with character length checks.
* **Read All Blogs:** Explore a dynamic, responsive grid showing recent posts. Restricted to authenticated users.
* **Detailed Page view:** Display full article content, author details, and published/edited dates.
* **Update & Delete:** Complete editing/deletion flow for personal blogs.

### 4. Code Quality & UX Enhancements
* **Centralized API service:** All REST requests are handled via a centralized Axios client (`api.js`) with dynamic path resolution and header token inject interceptor.
* **Optimized Dashboard fetching:** Frontend calls dedicated `/api/blogs/my` endpoint to fetch only owned blogs rather than fetching all and filtering on client.
* **Premium Design Aesthetics:** Floating glassmorphic navbar, typography via Google Font `Plus Jakarta Sans`, active states, micro-transitions, and responsive grids.

---

## 🛠️ Technology Stack

* **Frontend:** React.js, Vite, Tailwind CSS v4, Axios, React Router v6, Lucide React
* **Backend:** Node.js, Express.js, Mongoose, JWT, Bcrypt
* **Database:** MongoDB (Local instance)

---

## 📂 Project Structure

```text
Intern project 2/
├── backend/
│   ├── controllers/        # Route controllers (auth, blog)
│   ├── middleware/         # Auth verify middleware
│   ├── models/             # Database Schemas (User, Blog)
│   ├── routes/             # API Endpoints mapping
│   ├── server.js           # Server startup & DB connection
│   ├── .env.example        # Environment variables template
│   └── package.json        # Backend dependencies
├── frontend/
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable layout UI components
│   │   ├── context/        # Auth Context provider
│   │   ├── pages/          # Individual route pages
│   │   ├── services/       # Centralized API configs
│   │   ├── App.jsx         # App router & structure
│   │   ├── index.css       # Tailwind import & premium classes
│   │   └── main.jsx        # Bootstrapping React
│   ├── .env.example        # Frontend API URL environment template
│   └── package.json        # Frontend dependencies
├── README.md               # Complete Setup Guide
└── package.json            # Root configuration for concurrent execution
```

---

## ⚙️ Prerequisites

* **Node.js** (v18.0.0 or higher recommended)
* **npm** (v9.0.0 or higher)
* **MongoDB** installed and running locally at `mongodb://localhost:27017`

---

## 🚀 Setup & Execution Guide

### Step 1: Clone and Open Project
Open a terminal in the root folder of the project (`D:/Intern project 2`).

### Step 2: Set Environment Variables

#### Backend Environment Setup:
1. Navigate to the `backend` folder.
2. Rename `.env.example` to `.env` (or copy it).
3. Ensure configuration values are set:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/blog_app
   JWT_SECRET=supersecretjwtkey_replace_me_in_production
   ```

#### Frontend Environment Setup:
1. Navigate to the `frontend` folder.
2. Rename `.env.example` to `.env`.
3. Set the API gateway address:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### Step 3: Run the Application

You can launch the entire stack concurrently from the root directory:

1. Install root, backend, and frontend dependencies:
   ```bash
   # From root directory
   npm install
   npm run install-all
   ```
2. Start both Vite dev server and Express backend in parallel:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to:
   * Frontend App: **`http://localhost:5173`**
   * Backend Server: **`http://localhost:5000`**

---

## 🔌 API Route Reference

### Authentication Routes (`/api/auth`)
* **`POST /api/auth/register`** - Registers a new user. Enforces validation rules (trimmed name length >= 2, email regex check, password length >= 6).
* **`POST /api/auth/login`** - Authenticates credentials, returns signed JWT.
* **`GET /api/auth/me`** - Fetches current logged-in user profile details (requires Bearer token header).

### Blog Routes (`/api/blogs`)
* **`POST /api/blogs`** - Create a new blog post (auth required, content validation).
* **`GET /api/blogs`** - Get all blog posts (auth required).
* **`GET /api/blogs/my`** - Get all blogs published by the currently logged-in user (auth required).
* **`GET /api/blogs/:id`** - Get details of a specific blog post (auth required).
* **`PUT /api/blogs/:id`** - Edit an existing blog post (auth required, ownership check).
* **`DELETE /api/blogs/:id`** - Delete a blog post (auth required, ownership check).

---

## 🌐 Deployment Instructions

### 1. GitHub Repository Setup
1. Initialize git in the root project folder:
   ```bash
   git init
   ```
2. Add all files (the `.gitignore` files will automatically prevent `.env` and `node_modules` from being added):
   ```bash
   git add .
   ```
3. Commit and push to your remote GitHub repository:
   ```bash
   git commit -m "Initial commit - BlogSphere MERN application"
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

### 2. Frontend Deployment on Netlify
When deploying the frontend to Netlify:
1. Connect Netlify to your GitHub repository and choose the root directory of the site as `frontend`.
2. Configure Build settings:
   * **Build command:** `npm run build`
   * **Publish directory:** `dist` (resolves to `frontend/dist`)
3. Add Environment Variable:
   * Key: **`VITE_API_URL`**
   * Value: **`<your-backend-api-production-url>/api`** (e.g., hosted on Render or Fly.io)
4. Netlify will automatically handle client-side routing on page refresh thanks to the included `_redirects` and `netlify.toml` config files.

### 3. Backend Deployment (Render / Fly.io / Heroku)
When deploying the backend server:
1. Deploy the backend code using the `backend` folder as the root.
2. Set Environment Variables:
   * `PORT=5000` (or leave it to be set by the host)
   * `MONGODB_URI=<your-production-mongodb-connection-string>` (e.g., MongoDB Atlas)
   * `JWT_SECRET=<your-jwt-signing-secret-key>`
