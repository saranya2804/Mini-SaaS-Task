
# Mini SaaS Task Management System

A full-stack SaaS Task Management application built using React, Node.js, Express, PostgreSQL, Sequelize, and JWT Authentication.

---

# Features

- User Registration
- User Login Authentication
- JWT Token Authentication
- Create Tasks
- View Personal Tasks
- Update Task Status
- Delete Tasks
- Protected API Routes
- Responsive UI using Tailwind CSS

---

# Tech Stack

## Frontend
- React.js
- Tailwind CSS
- Axios
- Vite

## Backend
- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- JWT Authentication
- bcrypt

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Create .env file

```env
PORT=5000

DB_NAME=taskdb
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost

JWT_SECRET=mysecretkey
```

## Install dependencies

```bash
npm run dev
```

Install required backend packages:

```bash
npm install
```

```bash
npm install express sequelize pg pg-hstore bcrypt jsonwebtoken dotenv cors
```

Install development dependency:

```bash
npm install --save-dev nodemon
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Run frontend

Install frontend packages:

```bash
npm install axios react-router-dom
```

Install Tailwind CSS:

```bash
npm install -D tailwindcss @tailwindcss/vite
```

```bash
npm run dev
```


Frontend runs on:

```bash
http://localhost:5173
```

---

# API Endpoints

## Authentication

### Register User

```http
POST /api/auth/signup
```

### Login User

```http
POST /api/auth/login
```

---

# Task Routes

## Get Tasks

```http
GET /api/tasks
```

## Create Task

```http
POST /api/tasks
```

## Update Task

```http
PUT /api/tasks/:id
```

## Delete Task

```http
DELETE /api/tasks/:id
```

---

# Authentication

Protected routes use JWT token.

Example:

```http
Authorization: Bearer your_token
```

---

# Author

Saranya
>>>>>>> a38aee6d069a86b996b2f5e059cc09aa7ac047cd
