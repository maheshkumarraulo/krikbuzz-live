
import express from "express";
import {
  getMatches,
  createDemoMatch,
  getMatchBalls,
  getPlayerStats,
  assignPlayersToTeam,
  setPlayingXI,
  conductToss,
  startMatch,
  
  getLiveScore,
getRecentBalls,
getLiveMatch
} from "../controllers/matchController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all matches
router.get("/", getMatches);

// Create demo match
router.post("/demo", createDemoMatch);

// Get ball history
router.get("/:id/balls", getMatchBalls);

router.get("/:id/player-stats", getPlayerStats);

router.get("/:id/score", getLiveScore);

router.get("/:id/recent-balls", getRecentBalls);

router.get("/:id/live", getLiveMatch);

// Assign players to team (Admin only)
router.put(
  "/:id/squad",
  authMiddleware,
  adminMiddleware,
  assignPlayersToTeam
);

// Set Playing XI, Captain and Wicketkeeper (Admin only)
router.put(
  "/:id/playing-xi",
  authMiddleware,
  adminMiddleware,
  setPlayingXI
);
router.post(
  "/:id/toss",
  authMiddleware,
  adminMiddleware,
  conductToss
);
router.post(
  "/:id/start",
  authMiddleware,
  adminMiddleware,
  startMatch
);

export default router;
