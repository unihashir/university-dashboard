# Indus Valley University — Student Portal

A working student information system for a fictional but fully realised campus in Rawalpindi. The frontend is React; the backend is a small Express API that issues real JWT tokens and stores accounts in a local JSON file.

Students can register, sign in, open a protected dashboard, read their schedule and timetable, estimate a term GPA, and read registry notices.

## 1. Install the frontend

```bash
cd frontend
npm install
```

## 2. Install the backend

```bash
cd backend
npm install
```

## 3. Configure the `.env` file

Copy the example file and set a secret of your own. Do not commit the real secret.

```bash
cd backend
cp .env.example .env
```

Required variables:

| Name | Purpose | Example |
| --- | --- | --- |
| `PORT` | Port the API listens on | `5000` |
| `JWT_SECRET` | Signing key for access tokens | a long random string |
| `JWT_EXPIRES_IN` | Token lifetime | `7d` |

The API will refuse to start if `JWT_SECRET` is missing.

## 4. Start the backend

```bash
cd backend
npm run dev
```

The API listens on `http://localhost:5000`.

Useful routes:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me` (requires `Authorization: Bearer <token>`)
- `GET /api/health`

## 5. Start the frontend

In a second terminal:

```bash
cd frontend
npm run dev
```

Vite serves the app at `http://localhost:5173` and proxies `/api` to the backend, so the browser never has to call `localhost:5000` directly.

## 6. How JWT authentication works

1. On **signup**, the API validates the form, rejects duplicate emails and student IDs, hashes the password with **bcrypt**, and writes the account to `backend/data/users.json`. No token is issued yet.
2. On **login**, the API looks up the email, compares the password with `bcrypt.compare`, and signs a JWT with `jsonwebtoken` using `JWT_SECRET`. The payload is `{ id, email }`.
3. The frontend stores that token in `localStorage` (`ivu_token`) through `authService.js`. UI code never builds or decodes tokens itself.
4. `AuthContext` restores the session on load by calling `GET /api/auth/me` with the stored token. The middleware in `authMiddleware.js` verifies the signature. A bad or expired token clears the session.
5. `ProtectedRoute` sends visitors without a valid session to `/login` and remembers the page they wanted.

## 7. Create an account

Open **Signup** and enter:

- Full name
- Email
- Student ID (for example `CS-21084`)
- Current semester
- Password (at least 8 characters, with a letter and a number)
- Confirm password

You should see a success message, then be sent to the login page.

## 8. Log in

On **Login**, use the same email and password. After a successful response you are taken to the **Student Dashboard**. Your name appears in the navigation bar.

There is no shared demo password. Every account is created through signup.

## 9. How protected routes work

These pages require a valid session:

- Dashboard
- Schedule
- Timetable
- GPA Calculator
- Courses
- Announcements

Public pages:

- Home
- About
- Contact
- Login
- Signup

If you open a protected URL while signed out, React Router renders `ProtectedRoute`, which redirects to `/login`. After you sign in, you are returned to the page you asked for.

**Logout** removes the token, clears the user in context, and sends you back to login. Refreshing the browser will not restore that session.

## Project layout

```
frontend/          React + Vite app
  src/components/  Navbar, Footer, ProtectedRoute
  src/context/     AuthContext
  src/services/    authService (HTTP + token storage)
  src/pages/       All public and student pages
  src/data/        Sample academic records

backend/          Express API
  controllers/     Signup, login, current user
  routes/          /api/auth
  middleware/      JWT verification
  models/          JSON user store
  data/            users.json (created at runtime)
```

## Notes

- Passwords are never stored in plain text.
- JWT secrets are not hard-coded in source; they live in `.env`.
- Accounts persist in `backend/data/users.json` between restarts. Delete that file to wipe the local register.
- The GPA calculator runs entirely in the browser.
