import express from "express";
import { sendMessage } from "../controllers/chatController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import chatRateLimit from "../middleware/chatRateLimit.js";

const router = express.Router();

router.post(
  "/:id/chat",
  authMiddleware,
  chatRateLimit,
  sendMessage
);

export default router;