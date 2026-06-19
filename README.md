# Employee Management API

A complete backend API for an Employee Management System built with Node.js, Express, MongoDB, JWT authentication, Multer file uploads, and Cloudinary storage.

## Features

- User registration and login with JWT.
- Protected routes with Bearer token authentication.
- Employee CRUD operations.
- Search, filter, sort, and pagination for employees.
- File upload support for employee profile images and resume PDFs.
- Cloudinary integration for file storage.
- Dashboard statistics for total, active, inactive, and department-wise employee counts.
- Centralized error handling.
- Production-ready Express app structure.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Multer
- Cloudinary
- dotenv
- cors
- helmet
- morgan

## Project Structure

```bash
server/
├── config/
│   ├── cloudinary.js
│   └── database.js
├── controllers/
│   ├── authController.js
│   ├── dashboardController.js
│   └── employeeController.js
├── middleware/
│   ├── authMiddleware.js
│   ├── errorMiddleware.js
│   └── uploadMiddleware.js
├── models/
│   ├── Employee.js
│   └── User.js
├── routes/
│   ├── authRoutes.js
│   ├── dashboardRoutes.js
│   └── employeeRoutes.js
├── validators/
│   └── employeeValidator.js
├── app.js
├── server.js
└── package.json
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd your-project-folder
```

### 2. Install dependencies

```bash
npm install
```

If your backend is inside a `server` folder:

```bash
cd server
npm install
```

## Environment Variables

Create a `.env` file in the backend root and add:

```env
PORT=3000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
CLOUDINARY_URL=your_cloudinary_url
```

If you are using separate Cloudinary values, use:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Running the Project

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

## API Base URL

```bash
http://localhost:3000
```

---

# API Documentation

## Authentication

### Register User

- **Endpoint:** `POST /api/auth/register`
- **Auth:** No
- **Body type:** JSON

```json
{
  "fullName": "Test User",
  "email": "test@gmail.com",
  "password": "123456"
}
```

### Login User

- **Endpoint:** `POST /api/auth/login`
- **Auth:** No
- **Body type:** JSON

```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

### Get Current User

- **Endpoint:** `GET /api/auth/me`
- **Auth:** Yes
- **Headers:**

```bash
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Employee APIs

### Create Employee

- **Endpoint:** `POST /api/employees`
- **Auth:** Yes
- **Body type:** `form-data`

#### Fields

- `fullName` - text
- `email` - text
- `phoneNumber` - text
- `department` - text
- `designation` - text
- `salary` - text/number
- `address` - text
- `status` - text (`Active` or `Inactive`)
- `profileImage` - file
- `resumePdf` - file

#### Example form-data values

```text
fullName = Rahul Sharma
email = rahul@test.com
phoneNumber = 9876543210
department = IT
designation = Developer
salary = 50000
address = Ahmedabad
status = Active
```

### Get All Employees

- **Endpoint:** `GET /api/employees`
- **Auth:** Yes
- **Query Params:** optional

#### Example

```bash
/api/employees?page=1&limit=10&search=rahul&department=IT&status=Active&sortBy=createdAt&sortOrder=desc
```

#### Query Parameters

- `page` - page number
- `limit` - number of records per page
- `search` - search by name, email, department, or designation
- `department` - filter by department
- `status` - filter by Active or Inactive
- `sortBy` - field to sort by
- `sortOrder` - `asc` or `desc`

### Get Single Employee

- **Endpoint:** `GET /api/employees/:id`
- **Auth:** Yes

#### Example

```bash
/api/employees/664f1a1234567890abcd1234
```

### Update Employee

- **Endpoint:** `PUT /api/employees/:id`
- **Auth:** Yes
- **Body type:** JSON or `form-data`

#### Example JSON

```json
{
  "fullName": "Rahul Kumar",
  "designation": "Senior Developer",
  "salary": 60000
}
```

If updating files, use `form-data` and pass:
- `profileImage` file
- `resumePdf` file

### Delete Employee

- **Endpoint:** `DELETE /api/employees/:id`
- **Auth:** Yes

---

## Dashboard APIs

### Get Dashboard Stats

- **Endpoint:** `GET /api/dashboard/stats`
- **Auth:** Yes

#### Returns

- total employees
- active employees
- inactive employees
- department-wise employee counts

---

# Response Format

## Success Response

```json
{
  "success": true,
  "status": "success",
  "message": "Employee created successfully",
  "data": {}
}
```

## Error Response

```json
{
  "success": false,
  "status": "fail",
  "message": "Something went wrong"
}
```

---

# Authorization

For protected routes, add this header:

```bash
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# How to Use in Postman

## For JSON APIs

Use:
- `POST /api/auth/register`
- `POST /api/auth/login`

Select:
- Body → raw → JSON

## For File Upload APIs

Use:
- `POST /api/employees`
- `PUT /api/employees/:id`

Select:
- Body → form-data

Add text fields and file fields separately.

## For Protected Routes

First login and copy the token.

Then paste it into:
- Authorization tab → Bearer Token

Or use the header:

```bash
Authorization: Bearer YOUR_JWT_TOKEN
```

---

# Validation Rules

## User

- `fullName` is required.
- `email` must be valid and unique.
- `password` must be at least 6 characters.

## Employee

- `fullName` is required.
- `email` must be valid and unique.
- `phoneNumber` must be 10 to 15 digits.
- `department` is required.
- `designation` is required.
- `salary` must be a valid non-negative number.
- `address` is required.
- `status` must be `Active` or `Inactive`.

---

# Deployment Notes

When moving to production:

- Use MongoDB Atlas for the live database.
- Use Cloudinary for file storage.
- Deploy backend on Render or another Node.js host.
- Set all environment variables in the hosting dashboard.
- Update `FRONTEND_URL` to the deployed frontend domain.

---

# Common API Routes Summary

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | Yes | Get current user |
| POST | `/api/employees` | Yes | Create employee |
| GET | `/api/employees` | Yes | Get all employees |
| GET | `/api/employees/:id` | Yes | Get single employee |
| PUT | `/api/employees/:id` | Yes | Update employee |
| DELETE | `/api/employees/:id` | Yes | Delete employee |
| GET | `/api/dashboard/stats` | Yes | Get dashboard stats |

---

# Notes

- Make sure the server is running before testing APIs.
- Always use a valid JWT token for protected routes.
- For employee file uploads, use `form-data`, not JSON.
- If a route returns 404, confirm the route is mounted in `app.js`.

---

# License

This project is for educational and development use.