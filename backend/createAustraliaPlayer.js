import mongoose from "mongoose";
import dotenv from "dotenv";
import Player from "./models/Player.js";

dotenv.config();

const players = [
  { name: "Travis Head", country: "Australia", role: "batsman" },
  { name: "David Warner", country: "Australia", role: "batsman" },
  { name: "Steve Smith", country: "Australia", role: "batsman" },
  { name: "Marnus Labuschagne", country: "Australia", role: "batsman" },
  { name: "Glenn Maxwell", country: "Australia", role: "all-rounder" },
  { name: "Mitchell Marsh", country: "Australia", role: "all-rounder" },
  { name: "Alex Carey", country: "Australia", role: "wicketkeeper" },
  { name: "Pat Cummins", country: "Australia", role: "bowler" },
  { name: "Mitchell Starc", country: "Australia", role: "bowler" },
  { name: "Josh Hazlewood", country: "Australia", role: "bowler" },
  { name: "Adam Zampa", country: "Australia", role: "bowler" }
];

const createPlayers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    for (const player of players) {
      const exists = await Player.findOne({
        name: player.name,
        country: player.country
      });

      if (!exists) {
        await Player.create(player);
        console.log("Created:", player.name);
      } else {
        console.log("Already exists:", player.name);
      }
    }

    console.log("Australia players setup completed!");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createPlayers();