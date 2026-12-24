
import ChatMessage from "../models/ChatMessage.js";
import Match from "../models/Match.js";
import User from "../models/User.js";
import { moderateMessage } from "../services/geminiService.js";

// Send chat message
export const sendMessage = async (req, res) => {
  try {
    const { text } = req.body;
    const { id: matchId } = req.params;

    if (!text || typeof text !== "string" || !text.trim()) {
      return res.status(400).json({
        message: "Message cannot be empty"
      });
    }

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    // AI moderation
    const moderationResult = await moderateMessage(text.trim());

    if (moderationResult !== "ALLOW") {
      return res.status(422).json({
        message: "Your message was rejected by AI moderation."
      });
    }

    const user = await User.findById(req.user.id).select("name");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const message = await ChatMessage.create({
      matchId,
      userId: req.user.id,
      userName: user.name,
      text: text.trim()
    });

    res.status(201).json({
      message: "Chat message sent successfully",
      data: message
    });

  } catch (error) {
    console.error("Chat Error:", error.message);

    res.status(500).json({
      message: "Failed to send message",
      error: error.message
    });
  }
};
