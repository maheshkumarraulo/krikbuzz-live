import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import predictionRoutes from "./routes/predictionRoutes.js";
import leaderboardRoutes from "./routes/leaderboardRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import askRoutes from "./routes/askRoutes.js";
import simulationRoutes from "./routes/simulationRoutes.js";
import playerRoutes from "./routes/playerRoutes.js";
import Match from "./models/Match.js";
import mongoose from "mongoose";
import Ball from "./models/Ball.js";
import {
  registerMatchClient,
  unregisterMatchClient,
  broadcastBall
} from "./services/websocketHub.js";
import { createServer } from "http";
import { WebSocketServer } from "ws";

dotenv.config();

const app = express();
const server = createServer(app);

const wss = new WebSocketServer({
  server,
  path: "/ws"
});
wss.on("connection", async (ws, req) => {
      const url = new URL(req.url, "http://localhost");

  const matchId = url.searchParams.get("matchId");
  const since = Number(url.searchParams.get("since") ?? 0);
  let resolvedMatchId = null;
  if (!matchId) {
  ws.close(1008, "Match ID is required");
  return;
}

if (!Number.isSafeInteger(since) || since < 0) {
  ws.close(1008, "Invalid sequence number");
  return;
}
  try {
    const isObjectId = mongoose.Types.ObjectId.isValid(matchId);

    const match = await Match.findOne(
      isObjectId
        ? {
            $or: [
              { publicId: matchId },
              { _id: matchId }
            ]
          }
        : { publicId: matchId }
    ).select("_id");

    if (!match) {
      ws.close(1008, "Match not found");
      return;
    }

    console.log("Match found:", match._id.toString());
resolvedMatchId = match._id.toString();
// Register client before fetching missed balls
// so new live balls are buffered during replay.
ws.isReplaying = true;
ws.pendingLiveBalls = [];

registerMatchClient(resolvedMatchId, ws);
    const missedBalls = await Ball.find({
  matchId: match._id,
  seq: { $gt: since }
}).sort({ seq: 1 });

console.log("Missed balls found:", missedBalls.length);

let lastSentSeq = since;

// First send missed balls from database
for (const ball of missedBalls) {
  if (ws.readyState !== 1) break;

  const ballData = ball.toObject();

  ws.send(JSON.stringify({
    type: "ball",
    ...ballData
  }));

  lastSentSeq = Math.max(lastSentSeq, ballData.seq);
}

// Then send live balls received during replay
ws.pendingLiveBalls.sort((a, b) => a.seq - b.seq);

for (const ball of ws.pendingLiveBalls) {
  if (ws.readyState !== 1) break;

  // Skip duplicates already sent from database
  if (ball.seq <= lastSentSeq) continue;

  ws.send(JSON.stringify({
    type: "ball",
    ...ball
  }));

  lastSentSeq = ball.seq;
}

// Replay completed
ws.pendingLiveBalls = [];
ws.isReplaying = false;

  } catch (error) {
  console.error("WebSocket match lookup error:", error.message);

  if (resolvedMatchId) {
    unregisterMatchClient(resolvedMatchId, ws);
  }

  ws.close(1011, "Internal server error");
  return;
}
  console.log("New WebSocket client connected");
  console.log("Match ID:", matchId);
  console.log("Last received sequence:", since);

  ws.on("close", () => {
  if (resolvedMatchId) {
    unregisterMatchClient(resolvedMatchId, ws);
  }

  console.log("WebSocket client disconnected");
});

  ws.on("error", (error) => {
    console.error("WebSocket error:", error.message);
  });
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/matches", predictionRoutes);
app.use("/api/matches", leaderboardRoutes);
app.use("/api/matches", chatRoutes);
app.use("/api/matches", askRoutes);
app.use("/api/matches", simulationRoutes);
app.use("/api/players", playerRoutes);

// Health Check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

   server.listen(PORT, () => {
    console.log(`Krikbuzz server running on port ${PORT}`);
});
};

startServer();