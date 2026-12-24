import express from "express";
import { askMatch } from "../controllers/askController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/:id/ask", authMiddleware, askMatch);

export default router;