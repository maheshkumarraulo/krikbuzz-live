import Match from "../models/Match.js";
import Ball from "../models/Ball.js";
import { askMatchAI } from "../services/geminiService.js";

// Ask questions about a cricket match
export const askMatch = async (req, res) => {
  try {
    const { question } = req.body;
    const { id: matchId } = req.params;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        message: "Question cannot be empty"
      });
    }

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    // Fetch latest 20 balls
    const balls = await Ball.find({ matchId })
      .sort({ seq: -1 })
      .limit(20)
      .lean();

    const matchData = {
      matchName: match.name,
      team1: match.team1,
      team2: match.team2,
      status: match.status,
      currentInnings: match.currentInnings,
      currentOver: match.currentOver,
      recentBalls: balls.reverse()
    };

    const answer = await askMatchAI(question.trim(), matchData);

    res.status(200).json({
      answer
    });

  } catch (error) {
    console.error("Ask Match Error:", error.message);

    res.status(500).json({
      message: "Failed to answer question",
      error: error.message
    });
  }
};