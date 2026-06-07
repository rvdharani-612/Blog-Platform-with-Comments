# Blog Platform with Comments

## Project Overview

Blog Platform is a full-stack web application that allows users to register, log in, create blog posts, edit and delete their own posts, and interact with other users through comments.

The project demonstrates full-stack web development using React, Node.js, Express, MongoDB, and JWT Authentication.

---

## Features

### User Authentication

* User Registration
* User Login
* JWT-Based Authentication
* Protected Routes
* User Logout

### Blog Management

* Create Blog Posts
* View All Blog Posts
* View Individual Blog Posts
* Edit Own Posts
* Delete Own Posts

### Comment System

* Add Comments to Posts
* View Comments Under Posts
* User-Based Comment Tracking

### Backend Features

* RESTful API Architecture
* MongoDB Database Integration
* Express.js Server
* JWT Authentication Middleware
* Secure Password Hashing using bcryptjs

---

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* Vite

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

### Authentication

* JSON Web Token (JWT)
* bcryptjs

---

## Project Structure

```text
blog-platform/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── postController.js
│   └── routes/
│       ├── authRoutes.js
│       └── postRoutes.js
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── api/
        │   └── axios.js
        ├── context/
        │   └── AuthContext.jsx
        ├── components/
        └── pages/
```

---

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd blog-platform
```

---

### 2. Backend Setup

Navigate to backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=blogplatformsecretkey
```

Start backend server:

```bash
npm run dev
```

Expected Output:

```bash
MongoDB Connected
Server running on port 5000
```

---

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Expected Output:

```bash
Local: http://localhost:5173
```

---

## API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/register
```

Request Body:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}
```

---

#### Login User

```http
POST /api/auth/login
```

Request Body:

```json
{
  "email": "john@example.com",
  "password": "123456"
}
```

---

### Blog Posts

#### Get All Posts

```http
GET /api/posts
```

---

#### Get Single Post

```http
GET /api/posts/:id
```

---

#### Create Post

```http
POST /api/posts
```

Requires JWT Token.

---

#### Update Post

```http
PUT /api/posts/:id
```

Requires JWT Token.

---

#### Delete Post

```http
DELETE /api/posts/:id
```

Requires JWT Token.

---

### Comments

#### Add Comment

```http
POST /api/posts/:id/comment
```

Request Body:

```json
{
  "text": "Great article!"
}
```

Requires JWT Token.

---

## Database Schema

### User

```json
{
  "name": "User Name",
  "email": "user@email.com",
  "password": "hashedPassword"
}
```

### Post

```json
{
  "title": "Blog Title",
  "content": "Blog Content",
  "author": "UserId",
  "comments": []
}
```

### Comment

```json
{
  "user": "UserId",
  "text": "Comment Content"
}
```

---

## Learning Outcomes

This project helps in understanding:

* Full-Stack Web Development
* React Frontend Development
* REST API Design
* MongoDB Database Operations
* JWT Authentication
* CRUD Operations
* User Authorization
* State Management
* Component-Based Architecture

---

## Future Enhancements

* User Profile Page
* Like and Dislike System
* Search Blogs
* Blog Categories
* Rich Text Editor
* Image Upload Support
* Pagination
* Dark Mode
* Admin Dashboard

---
