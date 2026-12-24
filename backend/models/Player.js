
import mongoose from "mongoose";

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    country: {
      type: String,
      required: true,
      trim: true
    },

    role: {
      type: String,
      enum: ["batsman", "bowler", "all-rounder", "wicketkeeper"],
      required: true
    },

    battingStyle: {
      type: String,
      enum: ["right-hand", "left-hand"],
      default: null
    },

    bowlingStyle: {
      type: String,
      default: null
    },

    jerseyNumber: {
      type: Number,
      default: null
    },

    image: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

const Player = mongoose.model("Player", playerSchema);

export default Player;
