# 🏏 Krikbuzz Live

A full-stack cricket scoring and fan engagement platform built using the MERN stack.

## 🚀 Project Overview

Krikbuzz Live allows users to follow cricket matches, view ball-by-ball updates, track player statistics, and access match information through a web application.

## ✨ Features

- Live cricket scoreboard
- Automatic ball-by-ball match simulation
- Toss management
- Match start functionality
- Playing XI and team management
- Live runs, wickets, overs and extras
- Ball-by-ball commentary
- Batting statistics and strike rates
- Bowling statistics and economy rates
- Player information
- REST API integration
- WebSocket server infrastructure for live match updates and replay support

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- WebSocket (`ws`)
- JWT Authentication

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 🏗️ Project Architecture

```text
krikbuzz-live/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── public/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/maheshkumarraulo/krikbuzz-live.git
cd krikbuzz-live
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🌐 Live Demo

- **Frontend:** https://krikbuzz-live-seven-alpha.vercel.app
- **Backend Health:** https://krikbuzz-live-zdv0.onrender.com/api/health

## 📸 Application Screenshot

![Krikbuzz Live Scoreboard](frontend/public/krikbuzz-live-screenshot.png)

## 🤖 AI-Assisted Development & Code0 Experience

Code0 was used as an AI-assisted development tool for repository analysis, code review, and debugging.

### Verified Code0 Activities

**1. Repository Code Review**

- Used Code0 to review the existing project structure and identify potential implementation issues.
- Independently inspected the backend WebSocket implementation.
- Identified and fixed a missing `broadcastBall` export in `websocketHub.js`.
- Verified that the backend started successfully after the fix.

**2. Authentication & Authorization Security Review**

- Used Code0 to review JWT authentication middleware, admin authorization, signup and login validation, and potential security issues.
- Independently inspected the authentication and authorization implementation.
- Improved JWT payload validation in `authMiddleware.js`.
- Improved signup and login input validation and email normalization in `authController.js`.
- Tested login, invalid email rejection, duplicate signup rejection, and email case normalization using Postman.
- Verified the expected API responses.

**3. QA Test Planning and Debugging Review

**How Code0 helped:** Used Code0 to perform a read-only QA review of the Krikbuzz Live repository. It identified test scenarios covering authentication, admin authorization, match management, toss, match simulation, live score APIs, player statistics, and error handling.

**Independent verification:** Reviewed the suggested findings against the actual source code and distinguished code-level observations from tests requiring runtime execution.

**Outcome:** Created a structured QA test plan with expected API responses, edge cases, and potential security issues. No files were modified by Code0 during this review.

### Independent Testing and Verification

- Tested authentication using Postman.
- Verified toss and match-start APIs.
- Tested automatic match simulation.
- Verified live score and player statistics APIs.
- Tested the frontend and deployed production application.
- Built the frontend successfully using Vite.

## 🧪 Testing

The following functionality has been manually tested:

- Authentication and admin access
- Signup and login validation
- Duplicate email validation
- Match toss API
- Match start API
- Automatic match simulation
- Live score API
- Recent balls API
- Player statistics API
- Local frontend and backend
- Production deployment

## 👨‍💻 Development Experience

This project provided practical experience in:

- Full-stack MERN development
- REST API development
- MongoDB data modeling
- JWT authentication and authorization
- Real-time application architecture
- Debugging and API testing
- Cloud deployment using Vercel and Render
- AI-assisted development with Code0

## 📌 Project Status

The application is deployed, and its core match simulation, scoreboard, authentication, and player statistics functionality has been tested locally and in production.
