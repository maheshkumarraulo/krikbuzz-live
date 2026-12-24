
import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";

dotenv.config();

const createTestMatch = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const match = await Match.create({
      name: "Krikbuzz Target Test",
      team1: {
        name: "Team Alpha",
        shortName: "ALP"
      },
      team2: {
        name: "Team Beta",
        shortName: "BET"
      },
      status: "live",
      currentInnings: 2,
      currentOver: 0,
      totalRuns: 0,
      wickets: 0,
      legalBalls: 0,
      maxOvers: 2,
      target: 5,
      innings1: {
        runs: 4,
        wickets: 10,
        legalBalls: 12
      },
      innings2: {
        runs: 0,
        wickets: 0,
        legalBalls: 0
      }
    });

    console.log("Test match created successfully!");
    console.log("Test Match ID:", match._id.toString());

  } catch (error) {
    console.error("Test match creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createTestMatch();
