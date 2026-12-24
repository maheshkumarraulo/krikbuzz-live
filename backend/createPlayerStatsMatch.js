
import dotenv from "dotenv";
import mongoose from "mongoose";
import Match from "./models/Match.js";
import Player from "./models/Player.js";

dotenv.config();

const createPlayerStatsMatch = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const indiaNames = [
      "Rohit Sharma",
      "Shubman Gill",
      "Virat Kohli",
      "Shreyas Iyer",
      "KL Rahul",
      "Hardik Pandya",
      "Ravindra Jadeja",
      "Axar Patel",
      "Jasprit Bumrah",
      "Mohammed Siraj",
      "Kuldeep Yadav"
    ];

    const australiaNames = [
      "Travis Head",
      "David Warner",
      "Steve Smith",
      "Marnus Labuschagne",
      "Glenn Maxwell",
      "Mitchell Marsh",
      "Alex Carey",
      "Pat Cummins",
      "Mitchell Starc",
      "Josh Hazlewood",
      "Adam Zampa"
    ];

    const india = await Player.find({
      name: { $in: indiaNames },
      country: "India"
    });

    const australia = await Player.find({
      name: { $in: australiaNames },
      country: "Australia"
    });

    if (india.length !== 11 || australia.length !== 11) {
      throw new Error(
        `Players missing! India: ${india.length}, Australia: ${australia.length}`
      );
    }

    const findPlayer = (players, name) =>
      players.find(player => player.name === name)._id;

    const match = await Match.create({
      name: "Krikbuzz Player Stats Test",

      team1: {
        name: "India",
        shortName: "IND",
        players: india.map(p => p._id),
        playingXI: india.map(p => p._id),
        captain: findPlayer(india, "Rohit Sharma"),
        wicketkeeper: findPlayer(india, "KL Rahul")
      },

      team2: {
        name: "Australia",
        shortName: "AUS",
        players: australia.map(p => p._id),
        playingXI: australia.map(p => p._id),
        captain: findPlayer(australia, "Pat Cummins"),
        wicketkeeper: findPlayer(australia, "Alex Carey")
      },

      status: "upcoming",
      maxOvers: 20
    });

    console.log("Player Stats Match created!");
    console.log("Match ID:", match._id.toString());

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createPlayerStatsMatch();
