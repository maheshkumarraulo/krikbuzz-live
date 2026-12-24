
import Match from "../models/Match.js";
import {
  startSimulation,
  stopSimulation
} from "../services/simulationRunner.js";

// Start match simulation
export const startMatchSimulation = async (req, res) => {
  try {
    const { id: matchId } = req.params;

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    if (match.status !== "live") {
      return res.status(400).json({
        message: "Match is not live"
      });
    }

    startSimulation(matchId);

    res.status(200).json({
      message: "Match simulation started successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to start simulation",
      error: error.message
    });
  }
};

// Stop match simulation
export const stopMatchSimulation = async (req, res) => {
  try {
    const { id: matchId } = req.params;

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    stopSimulation(matchId);

    res.status(200).json({
      message: "Match simulation stopped successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to stop simulation",
      error: error.message
    });
  }
};
