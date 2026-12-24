
import express from "express";

import {
  createPlayer,
  getPlayers,
  getPlayerById,
  updatePlayer,
  deletePlayer
} from "../controllers/playerController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all players
router.get("/", getPlayers);

// Get player by ID
router.get("/:id", getPlayerById);

// Create player (Admin only)
router.post(
  "/",
  authMiddleware,
  adminMiddleware,
  createPlayer
);

// Update player (Admin only)
router.put(
  "/:id",
  authMiddleware,
  adminMiddleware,
  updatePlayer
);

// Delete player (Admin only)
router.delete(
  "/:id",
  authMiddleware,
  adminMiddleware,
  deletePlayer
);

export default router;
