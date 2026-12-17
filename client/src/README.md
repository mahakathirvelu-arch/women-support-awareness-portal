# Women Support and Awareness Portal

A MERN stack portal for browsing information about women's rights, government schemes, helplines, and support organizations. Visitors can browse resources without logging in. Admins can log in to manage resources.

## Features

- Browse resources without an account
- Search resources by title and filter by category
- View resource details
- Admin login and logout
- Admin can add, edit, and delete resources
- Form validation for required fields and website links

## Technologies

- MongoDB Atlas, Express, React, Node.js
- Mongoose, JWT, bcryptjs
- React Router, Fetch API

## Run locally

1. Install dependencies in both `server` and `client` folders using `npm install`.
2. Create `server/.env` with the required variable names listed below.
3. Add an admin account using `node seedAdmin.js` from the `server` folder.
4. Start the backend from `server` using `node server.js`.
5. Start the frontend from `client` using `npm run dev`.
6. Open the local address shown by Vite.

## Environment variable names

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Do not add secret values to this README or upload `.env` files.

## API endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| GET | `/api/resources` | Public |
| GET | `/api/resources/:id` | Public |
| POST | `/api/resources` | Admin |
| PUT | `/api/resources/:id` | Admin |
| DELETE | `/api/resources/:id` | Admin |

## AI prompts and review

1. Prompt: “Help me plan a MERN portal with public resources and admin-only management.”  
   Review: Checked the suggested features against the project requirements.

2. Prompt: “Help me create Mongoose schemas and protected Express routes for resource management.”  
   Review: Checked the fields, validation, and admin-only access in the code.

3. Prompt: “Help me connect the React resources pages to the Express API.”  
   Review: Checked that resources load, search/filter work, and admin changes appear on the public page.

## Sample content and fact checking

Sample entries are placeholders. Before submission, replace them with information verified from official government or organization websites. Verify every helpline number, scheme detail, and organization name.

## Submission links

- GitHub repository: [Add link]
- Live application: [Add link]