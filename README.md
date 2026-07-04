# NutriTrack — Personal Calorie & Nutrition Tracker

A full-stack MERN app for setting a daily calorie/macro target and logging meals against it. Built as a learning + portfolio project covering React, Node/Express, MongoDB, and JWT authentication.

## Features
- Sign up / log in with JWT-based authentication (passwords hashed with bcrypt)
- Automatic daily calorie & macro targets (Mifflin-St Jeor equation), recalculated whenever your profile changes
- Log meals manually (calories, protein, carbs, fat, fiber)
- Dashboard with progress bars comparing today's intake to your targets
- Food history with delete
- Editable profile (age, height, weight, gender, activity level, goal)

## Tech stack
- **Frontend:** React (Vite), React Router, Axios, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt

## Project structure
```
NutriTrack/
├── client/                 React frontend (Vite)
│   ├── src/
│   │   ├── components/     Navbar, ProtectedRoute, ProgressCard
│   │   ├── pages/          Home, Login, Register, Dashboard, AddFood, History, Profile
│   │   ├── context/        AuthContext (global login state)
│   │   ├── services/       api.js (Axios instance + JWT interceptor)
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
├── server/                 Express API
│   ├── config/db.js        MongoDB connection
│   ├── models/             User, FoodLog, WeightLog (Mongoose schemas)
│   ├── controllers/        Route logic (auth, user, food, weight)
│   ├── routes/             Express routers
│   ├── middleware/auth.js  JWT verification
│   ├── utils/calorieCalculator.js   Mifflin-St Jeor calculation
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── README.md
```

## Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account (free tier is enough), or a local MongoDB instance
- Git

## Getting started locally

### 1. Clone your repo
```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Backend setup
```bash
cd server
npm install
cp .env.example .env
```
Open `server/.env` and fill in:
```
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=a_long_random_string
PORT=5000
CLIENT_URL=http://localhost:5173
```
Then start it:
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Visit `http://localhost:5000/api/health` — you should see `{"status":"ok"}`.

### 3. Frontend setup
Open a **second terminal**:
```bash
cd client
npm install
cp .env.example .env   # optional — only needed if your API isn't on localhost:5000
npm run dev
```
The app runs at `http://localhost:5173`.

### 4. Try it out
Go to `http://localhost:5173`, sign up for an account, fill in your profile (age, height, weight, gender, activity level, goal) to generate your daily targets, then log a meal and watch the dashboard update.

## Environment variables

**server/.env**
| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | Any long random string, used to sign auth tokens |
| `PORT` | Port for the API server (default 5000) |
| `CLIENT_URL` | URL of the frontend, for CORS (default `http://localhost:5173`) |

**client/.env** (optional)
| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the API. Defaults to `http://localhost:5000/api` if not set |

## API reference
All routes except register/login require a `Authorization: Bearer <token>` header.

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Log in |
| GET | `/api/auth/me` | Yes | Get current user |
| PUT | `/api/users/profile` | Yes | Update profile, recalculates targets |
| POST | `/api/food` | Yes | Add a food log entry |
| GET | `/api/food/today` | Yes | Today's entries + totals |
| GET | `/api/food/history` | Yes | Full food history |
| PUT | `/api/food/:id` | Yes | Edit an entry |
| DELETE | `/api/food/:id` | Yes | Delete an entry |
| POST | `/api/weight` | Yes | Log a weight entry |
| GET | `/api/weight` | Yes | Weight history |
| DELETE | `/api/weight/:id` | Yes | Delete a weight entry |

## How daily targets are calculated
Uses the Mifflin-St Jeor equation for BMR, scaled by activity level, then adjusted ±500 kcal/day for a lose/gain goal (~0.5kg/week). Macros are split 30% protein / 40% carbs / 30% fat by calories, with fiber at ~14g per 1000 kcal. See `server/utils/calorieCalculator.js`. Targets are recomputed automatically whenever profile inputs (age, height, weight, gender, activity level, goal) change.

## Adding this to your own GitHub repo
This project already includes `.gitignore` files (root, `client/`, and `server/`) that exclude `node_modules`, build output, and `.env` files, so your secrets and dependencies won't be committed. From the project root:
```bash
git init
git add .
git commit -m "Initial commit: NutriTrack MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
If you're adding this into an **existing** repo instead, copy the `client/` and `server/` folders in, merge the `.gitignore` contents with your own, then `git add . && git commit`.

## Deployment
This is a two-service deployment (frontend + backend) plus a hosted database:

1. **Database:** Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), whitelist your deployment's IP (or `0.0.0.0/0` for simplicity), and copy the connection string into your backend's environment variables as `MONGO_URI`.
2. **Backend → [Render](https://render.com):** New Web Service → connect your GitHub repo → set root directory to `server` → build command `npm install` → start command `npm start` → add environment variables (`MONGO_URI`, `JWT_SECRET`, `PORT`, `CLIENT_URL` set to your future Vercel URL).
3. **Frontend → [Vercel](https://vercel.com):** New Project → connect your GitHub repo → set root directory to `client` → framework preset "Vite" → add environment variable `VITE_API_URL` pointing to your Render backend URL (e.g. `https://your-app.onrender.com/api`).
4. Once both are deployed, go back to Render and update `CLIENT_URL` to your actual Vercel domain (needed for CORS to allow requests from the deployed frontend).

## Known scope decisions (deliberate, for v1)
- Food is logged manually only — no barcode scan or nutrition-API lookup.
- JWT is stored in `localStorage` for simplicity. For production hardening, an httpOnly cookie is more resistant to XSS.
- Weight-tracking API exists (`server/routes/weightRoutes.js`) but has no frontend page yet.
- No charts yet — dashboard uses progress bars instead of graphs.

## License
Free to use for personal, academic, or portfolio purposes.
