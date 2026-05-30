# RBAC Authentication System

A full-stack Role-Based Access Control (RBAC) Authentication System built using:

## Technologies

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- bcryptjs

### Frontend
- React
- Vite
- React Router
- Axios
  
### API Testing
- POSTMAN

## Features

- User Registration
- User Login
- Password Hashing
- JWT Authentication
- Role-Based Authorization
- Protected Routes
- Dashboard
- Logout Functionality

## Roles 

### USER
- Can access user content

### ADMIN
- Can access admin content

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Content

GET /api/public

GET /api/user

GET /api/admin

## Setup

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Database

Create MySQL database:

```sql
CREATE DATABASE rbac_db;
```

Create users table:

```sql
CREATE TABLE users (
 id INT PRIMARY KEY AUTO_INCREMENT,
 name VARCHAR(100),
 email VARCHAR(100) UNIQUE,
 password VARCHAR(255),
 role VARCHAR(20)
);
```
