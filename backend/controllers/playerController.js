
import mongoose from "mongoose";
import Match from "../models/Match.js";
import Player from "../models/Player.js";

// Create a new player
export const createPlayer = async (req, res) => {
  try {
    const {
      name,
      country,
      role,
      battingStyle,
      bowlingStyle,
      jerseyNumber,
      image
    } = req.body;

    const player = await Player.create({
      name,
      country,
      role,
      battingStyle,
      bowlingStyle,
      jerseyNumber,
      image
    });

    res.status(201).json({
      message: "Player created successfully",
      player
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create player",
      error: error.message
    });
  }
};

// Get all players
export const getPlayers = async (req, res) => {
  try {
    const players = await Player.find().sort({ createdAt: -1 });

    res.status(200).json(players);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch players",
      error: error.message
    });
  }
};

// Get player by ID
export const getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid player ID"
      });
    }

    const player = await Player.findById(id);

    if (!player) {
      return res.status(404).json({
        message: "Player not found"
      });
    }

    res.status(200).json(player);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch player",
      error: error.message
    });
  }
};

// Update player
export const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid player ID"
      });
    }

    const allowedFields = [
      "name",
      "country",
      "role",
      "battingStyle",
      "bowlingStyle",
      "jerseyNumber",
      "image"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update"
      });
    }

    const player = await Player.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!player) {
      return res.status(404).json({
        message: "Player not found"
      });
    }

    res.status(200).json({
      message: "Player updated successfully",
      player
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update player",
      error: error.message
    });
  }
};




export const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid player ID"
      });
    }

    const player = await Player.findById(id);

    if (!player) {
      return res.status(404).json({
        message: "Player not found"
      });
    }

    await Match.updateMany(
      {},
      {
        $pull: {
          "team1.players": player._id,
          "team2.players": player._id,
          "team1.playingXI": player._id,
          "team2.playingXI": player._id
        },
        $unset: {
          "team1.captain": player._id,
          "team2.captain": player._id,
          "team1.wicketkeeper": player._id,
          "team2.wicketkeeper": player._id
        }
      }
    );

    await Player.findByIdAndDelete(id);

    res.status(200).json({
      message: "Player deleted successfully",
      player
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete player",
      error: error.message
    });
  }
};