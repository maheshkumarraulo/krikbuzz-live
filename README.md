# Krikbuzz Live 🏏

**A Cricket Fan Engagement Platform built with the MERN Stack**

Krikbuzz Live is a web application designed to bring cricket fans closer to live matches through score updates, player statistics, predictions, leaderboards, chat and AI-powered cricket assistance.

## Features

- **Live Scoreboard:** Match score, overs, run rate and recent ball information.
- **Match Management:** Match information, teams and player details.
- **Player Statistics:** Player performance and match statistics.
- **Predictions:** Cricket match prediction functionality.
- **Leaderboard:** Competitive fan leaderboard.
- **Fan Chat:** Chat functionality for cricket fans.
- **AI Cricket Assistant:** AI-powered cricket question-answering functionality.
- **Match Simulation:** Backend match simulation and ball-by-ball data management.
- **Authentication:** User registration and login.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Real-time infrastructure | WebSocket (`ws`) |
| AI integration | Google Gemini API |

## Project Structure

```text
krikbuzz-live/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── services/
│       └── App.jsx
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google Gemini API key (for AI functionality)

### 1. Clone the repository

```bash
git clone https://github.com/maheshkumarraulo/krikbuzz-live.git
cd krikbuzz-live
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local Vite URL displayed in the terminal, usually:

http://localhost:5173

## API Health Check

Backend health endpoint:

```text
GET http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## Testing and Verification

The following checks have been performed during development:

- Backend health endpoint returned `{"status":"ok"}`.
- Frontend production build completed successfully using `npm run build`.
- Git repository initialized and source code pushed to GitHub.

Automated test coverage and deployment verification are not yet documented.

## AI-Assisted Development Experience — Code0

Code0 was used through the VS Code extension during development.

### Documented Code0 activity

**1. Read-only repository code review**

- Asked Code0 to inspect backend architecture, API routes, MongoDB models, authentication, frontend integration, validation, security and testing.
- Requested a prioritized report without modifying project files.
- Independently checked the reported WebSocket export issue against the backend startup error.
- Corrected the missing `broadcastBall` export and verified that the backend started successfully.

Additional Code0 activities will be documented here only after they are genuinely performed and independently verified.

## Current Project Status

Krikbuzz Live has a working local frontend build and backend health endpoint. Further integration testing, security hardening, automated tests and deployment remain part of the development roadmap.

## Application Screenshot

![Krikbuzz Live Scoreboard](frontend/public/krikbuzz-live-screenshot.png)

## Repository

[GitHub — Krikbuzz Live](https://github.com/maheshkumarraulo/krikbuzz-live)

---

**Built as a MERN Stack cricket fan engagement project.**
