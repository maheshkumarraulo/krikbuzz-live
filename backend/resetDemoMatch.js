import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";
import Ball from "./models/Ball.js";

dotenv.config();

const resetMatch = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const matchId = "6b295838e0a81516f37bf617";

    const match = await Match.findById(matchId);

    if (!match) {
      throw new Error("Demo match not found");
    }

    await Ball.deleteMany({ matchId });

    match.status = "live";
    match.currentInnings = 1;
    match.currentOver = 0;
    match.totalRuns = 0;
    match.wickets = 0;
    match.legalBalls = 0;
    match.maxOvers = 20;
    match.target = null;

    match.innings1 = {
      runs: 0,
      wickets: 0,
      legalBalls: 0
    };

    match.innings2 = {
      runs: 0,
      wickets: 0,
      legalBalls: 0
    };

    await match.save();

    console.log("Demo match reset successfully!");
  } catch (error) {
    console.error("Reset failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetMatch();