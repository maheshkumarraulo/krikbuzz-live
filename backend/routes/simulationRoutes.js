
import express from "express";
import {
  startMatchSimulation,
  stopMatchSimulation
} from "../controllers/simulationController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Start simulation
router.post(
  "/:id/simulate",
  authMiddleware,
  adminMiddleware,
  startMatchSimulation
);

// Stop simulation
router.post(
  "/:id/simulate/stop",
  authMiddleware,
  adminMiddleware,
  stopMatchSimulation
);

export default router;
