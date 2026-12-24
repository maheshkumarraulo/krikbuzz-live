import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";

dotenv.config();

const createTossTestMatch = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const match = await Match.create({
      name: "Krikbuzz Toss Test",

      team1: {
        name: "India",
        shortName: "IND"
      },

      team2: {
        name: "Australia",
        shortName: "AUS"
      },

      status: "upcoming",

      currentInnings: 1,
      currentOver: 0,
      totalRuns: 0,
      wickets: 0,
      legalBalls: 0,
      maxOvers: 20
    });

    console.log("Toss test match created successfully!");
    console.log("Toss Test Match ID:", match._id.toString());

  } catch (error) {
    console.error("Toss test match creation failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createTossTestMatch();