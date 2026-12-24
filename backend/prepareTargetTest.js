import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";

dotenv.config();

const prepareTargetTest = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const matchId = "6b2bfe14053caa525ad0c2d3";

    const match = await Match.findById(matchId);

    if (!match) {
      throw new Error("Test match not found");
    }

    match.totalRuns = 4;
    match.innings2.runs = 4;

    await match.save();

    console.log("Target test prepared successfully!");
    console.log("Current Score: 4/0");
    console.log("Target:", match.target);

  } catch (error) {
    console.error("Preparation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

prepareTargetTest();