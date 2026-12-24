
import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";
import Ball from "./models/Ball.js";
import { simulateBall } from "./services/simulationService.js";

dotenv.config();

const testExtras = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const matchId = "6b2c01a6bffb296be6aa011b";

    const deliveries = ["wide", "no-ball", "bye", "leg-bye"];

    for (const type of deliveries) {
      const result = await simulateBall(matchId, type);
      console.log(`${type}: ${result.extras} extra run(s)`);
    }

    const match = await Match.findById(matchId);

    const balls = await Ball.find({
      matchId,
      innings: 1
    }).sort({ seq: 1 });

    console.log("\n--- FINAL TEST RESULT ---");
    console.log("Total Runs:", match.totalRuns);
    console.log("Extras:", match.innings1.extras);
    console.log("Legal Balls:", match.legalBalls);
    console.log("Ball Records:", balls.length);

    console.log("\nDelivery Types:");
    console.log(balls.map(ball => ({
      type: ball.extraType,
      runs: ball.runs,
      extras: ball.extras,
      legal: !["wide", "no-ball"].includes(ball.extraType)
    })));

  } catch (error) {
    console.error("Extras test failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testExtras();
