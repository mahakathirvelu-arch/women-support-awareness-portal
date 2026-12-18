# Women Support and Awareness Portal

A MERN web application that helps visitors find information about women's rights, government schemes, helplines, and support organizations. An admin can log in and manage the resources shown on the portal.

## Live Demo

- Frontend: https://women-support-awareness-portal-1.onrender.com
- Backend API: https://women-support-awareness-portal.onrender.com

## Features

- Browse support resources without logging in
- Search resources by title
- Filter resources by category
- View resource details
- Admin login with JWT authentication
- Admin can add, edit, and delete resources
- Responsive interface for different screen sizes

## Categories

- Women's Rights
- Government Schemes
- Helplines
- Support Organizations

## Tech Stack

- Frontend: React, Vite, React Router, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas with Mongoose
- Authentication: JWT and bcryptjs
- Deployment: Render

## Project Structure

```text
women-support-awareness-portal/
├── client/             # React frontend
│   └── src/
│       ├── components/
│       └── pages/
└── server/             # Express backend
    ├── middleware/
    ├── models/
    ├── routes/
    ├── seedAdmin.js
    └── server.js
```

## Run Locally

### 1. Requirements

Install Node.js and npm. Create a MongoDB Atlas database and allow your current IP address in its Network Access settings.

### 2. Configure the backend

Open a terminal in the project folder:

```bash
cd server
npm install
```

Create `server/.env` and add your own values:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_private_random_secret
ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_private_admin_password
```

Keep `.env` private. Do not upload it to GitHub.

Create the admin account and start the backend:

```bash
node seedAdmin.js
node server.js
```

### 3. Start the frontend

Open a second terminal in the project folder:

```bash
cd client
npm install
npm run dev
```

Open the local address shown in the terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/resources` | Public | List resources |
| GET | `/api/resources/:id` | Public | View one resource |
| POST | `/api/resources` | Admin | Add a resource |
| PUT | `/api/resources/:id` | Admin | Update a resource |
| DELETE | `/api/resources/:id` | Admin | Delete a resource |

Admin endpoints require a valid JWT token.

## Notes

- Replace sample or placeholder resources with information checked against official sources before using them as real support information.
- Keep database credentials, admin passwords, and JWT secrets out of GitHub.
- The Render free service may take a short time to respond after being inactive.
