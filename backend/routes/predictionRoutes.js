import express from "express";
import { createPrediction } from "../controllers/predictionController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/predictions", authMiddleware, createPrediction);

export default router;