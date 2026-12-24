# 🏏 Krikbuzz Live

A real-time cricket scoring and fan engagement platform built using the MERN stack.

## 🚀 Project Overview

Krikbuzz Live is a full-stack cricket application that allows users to follow live cricket matches, view ball-by-ball updates, track player statistics, and access match information.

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
- WebSocket infrastructure for live updates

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

Code0 was used as a development assistance tool during repository review and debugging.

### Verified Code0 Activity

1. **Repository Code Review**
   - Used Code0 to review the existing project structure and identify potential implementation issues.
   - Independently inspected the backend WebSocket implementation.
   - Identified and fixed a missing `broadcastBall` export in `websocketHub.js`.
   - Verified that the backend started successfully after the fix.

### Independent Testing and Verification

- Tested authentication using Postman.
- Verified toss and match-start APIs.
- Tested automatic match simulation.
- Verified live score and player statistics APIs.
- Tested the frontend and deployed production application.
- Built the frontend successfully using Vite.

*Additional Code0 activities will be documented here after they are genuinely completed and independently verified.*

## 🧪 Testing

The following functionality has been manually tested:

- Authentication and admin access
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

The application is deployed and its core match simulation, scoreboard, and player statistics functionality has been tested locally and in production.
