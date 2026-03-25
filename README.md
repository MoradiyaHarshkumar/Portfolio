# Personal Portfolio Website (Production-Ready)

Complete full-stack personal portfolio with dynamic content management, secure REST APIs, MongoDB persistence, and admin dashboard.

## 1. Folder Structure

```text
Personal_Portfolio/
├─ backend/
│  ├─ config/
│  │  ├─ db.js
│  │  └─ multer.js
│  ├─ controllers/
│  │  ├─ authController.js
│  │  ├─ contactController.js
│  │  ├─ projectController.js
│  │  └─ skillController.js
│  ├─ middleware/
│  │  ├─ asyncHandler.js
│  │  ├─ authMiddleware.js
│  │  ├─ errorMiddleware.js
│  │  └─ validateMiddleware.js
│  ├─ models/
│  │  ├─ Message.js
│  │  ├─ Project.js
│  │  ├─ Skill.js
│  │  └─ User.js
│  ├─ routes/
│  │  ├─ authRoutes.js
│  │  ├─ contactRoutes.js
│  │  ├─ projectRoutes.js
│  │  └─ skillRoutes.js
│  ├─ utils/
│  │  ├─ generateToken.js
│  │  └─ sendEmail.js
│  ├─ uploads/
│  ├─ .env.example
│  ├─ .gitignore
│  ├─ package.json
│  ├─ seed.js
│  └─ server.js
├─ frontend/
│  ├─ assets/
│  ├─ css/
│  │  ├─ admin.css
│  │  └─ styles.css
│  ├─ js/
│  │  ├─ admin.js
│  │  ├─ api.js
│  │  ├─ config.js
│  │  └─ main.js
│  ├─ admin.html
│  ├─ index.html
│  └─ .gitignore
└─ README.md
```

## 2. Backend Setup

1. Open terminal in `backend`.
2. Install dependencies:
   - `npm install`
3. Create `.env` from `.env.example`.
4. Start dev server:
   - `npm run dev`

## 3. Database Models (MongoDB + Mongoose)

- `users`: admin/user credentials with bcrypt password hashing.
- `projects`: title, description, tech stack, image, link, featured.
- `skills`: name, level (1-100).
- `messages`: contact submissions with sender details.

## 4. API Endpoints (RESTful)

Public endpoints:
- `GET /api/projects`
- `GET /api/skills`
- `POST /api/contact`
- `GET /api/health`

Admin-protected endpoints (Bearer token):
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `POST /api/skills`
- `PUT /api/skills/:id`
- `DELETE /api/skills/:id`
- `GET /api/contact`

Auth endpoints:
- `POST /api/auth/login`
- `POST /api/auth/bootstrap-admin` (run once)

## 5. Middleware and Config

Security and architecture highlights:
- `helmet` for HTTP security headers.
- `cors` with allowlist from `CORS_ORIGIN`.
- `express-rate-limit` for API abuse mitigation.
- `express-mongo-sanitize` to block Mongo query injection.
- `express-validator` request validation.
- centralized error middleware for consistent API responses.
- JWT auth middleware with admin role-based checks.
- `multer` for image upload (JPEG/PNG/WEBP, max 3MB).

## 6. Frontend Structure

Public website:
- `frontend/index.html`: Home, About, Skills, Projects, Contact.
- `frontend/js/main.js`: rendering dynamic data, animations, validation.
- `frontend/js/api.js`: centralized API calls.

Admin panel:
- `frontend/admin.html`
- `frontend/js/admin.js`: login + CRUD for projects/skills + view contact messages.

## 7. Complete Frontend Behavior

- Mobile-first responsive layout.
- Smooth scrolling and reveal animations.
- Dynamic skills/projects fetched from backend.
- Contact form with client-side validation.
- Loading states and user-friendly error/success states.

## 8. Backend Integration

Default frontend API base URL is set in:
- `frontend/js/config.js`

```js
window.PORTFOLIO_CONFIG = {
  API_BASE_URL: "http://localhost:5000/api"
};
```

For production, update `API_BASE_URL` to your deployed backend URL.

## 9. Environment Variables (`backend/.env`)

Required keys:

Note: The values below are placeholders only. Use your real credentials in `backend/.env` locally and never commit that file.

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_strong_jwt_secret
CORS_ORIGIN=http://127.0.0.1:5500,http://localhost:5500
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@example.com
SMTP_PASS=your-email-password-or-app-password
SMTP_FROM=your-email@example.com
CONTACT_RECEIVER=your-email@example.com
ADMIN_NAME=Portfolio Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=changeThisAdminPassword
```

## 10. Deployment Guide

### Backend on Render (or Railway)

1. Push repo to GitHub.
2. Create a Web Service in Render.
3. Root directory: `backend`.
4. Build command: `npm install`.
5. Start command: `npm start`.
6. Add environment variables from `.env`.
7. Set `CORS_ORIGIN` to your frontend production URL.
8. Ensure MongoDB Atlas network access allows Render/Railway.

### Frontend on Netlify (or Vercel)

1. Deploy `frontend` folder as a static site.
2. Before deploy, update `frontend/js/config.js` with backend API URL.
3. Redeploy frontend.
4. Verify API requests and CORS.

### MongoDB Atlas

1. Create cluster and database user.
2. Allow trusted network access (or `0.0.0.0/0` temporarily during testing).
3. Copy connection string into `MONGO_URI`.

## 11. Testing Instructions

### Manual API testing (Postman/Thunder Client)

1. Call `POST /api/auth/bootstrap-admin` once.
2. Login using `POST /api/auth/login` and copy token.
3. Use Bearer token for admin routes:
   - create/update/delete skills
   - create/update/delete projects
   - fetch contact messages
4. Test public routes:
   - `GET /api/skills`
   - `GET /api/projects`
   - `POST /api/contact`

### Browser testing

1. Run backend: `npm run dev` in `backend`.
2. Serve frontend (VS Code Live Server or any static server).
3. Verify:
   - skills and projects load dynamically.
   - contact form validates and submits.
   - admin login works.
   - CRUD updates are reflected on public page.

## Production Notes

- Image uploads are stored on local disk (`uploads/`). For long-term production, use cloud storage (Cloudinary/S3).
- `POST /api/auth/bootstrap-admin` should be disabled or protected after first setup.
- Add automated tests (Jest + Supertest) before large-scale deployment.
