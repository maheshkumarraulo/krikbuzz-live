import Prediction from "../models/Prediction.js";
import Match from "../models/Match.js";

// Create a prediction
export const createPrediction = async (req, res) => {
  try {
    const { innings, over, bucket } = req.body;
    const { id: matchId } = req.params;
    const userId = req.user.id;

    // Validate input
    if (!innings || over === undefined || !["0-5", "6-10", "11+"].includes(bucket)) {
      return res.status(400).json({
        message: "Invalid prediction details"
      });
    }

    // Check match
    const match = await Match.findById(matchId);

    if (!match || match.status !== "live") {
      return res.status(404).json({
        message: "Live match not found"
      });
    }

    // Save prediction
    const prediction = await Prediction.create({
      matchId,
      userId,
      innings,
      over,
      bucket
    });

    res.status(201).json({
      message: "Prediction submitted successfully",
      prediction
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already predicted for this over"
      });
    }

    res.status(500).json({
      message: "Failed to submit prediction",
      error: error.message
    });
  }
};