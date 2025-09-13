# Medical Equipment Server

This application is a backend server for managing medical and office equipment, clients, users, and related categories. It is built with Node.js, Express, and MongoDB (using Mongoose). The server provides RESTful APIs for CRUD operations on various resources such as medical equipment, office equipment, blogs, clients, and users.

## Features
- User authentication and JWT-based authorization
- CRUD operations for medical and office equipment
- Management of equipment categories
- Blog management
- Client management
- Secure connection to MongoDB Atlas
- Environment-based configuration

## Folder Structure
- `controllers/` — Route handlers for each resource
- `models/` — Mongoose schemas and models
- `routes/` — API route definitions
- `services/` — Business logic and database operations
- `utils/` — Utility functions (e.g., JWT token generation)

## Getting Started
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up your `.env` file with MongoDB credentials and JWT secret
4. Start the server: `npm start` or `node server.js`

## API Endpoints
- `/api/v1/medicalEquipment` — Manage medical equipment
- `/api/v1/officeEquipment` — Manage office equipment
- `/api/v1/clients` — Manage clients
- `/api/v1/blogs` — Manage blogs
- `/api/v1/users` — Manage users

## Deployment
The app is ready for deployment on platforms like Vercel or any Node.js-compatible hosting.

---

For more details, see the code and comments in each folder.