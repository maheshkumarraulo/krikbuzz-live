
import { startSimulation } from "../services/simulationRunner.js";
import Match from "../models/Match.js";
import Ball from "../models/Ball.js";
import Player from "../models/Player.js";
import mongoose from "mongoose";

// Get all matches
export const getMatches = async (req, res) => {
  try {
const matches = await Match.find()
  .populate("team1.players")
  .populate("team2.players")
  .populate("team1.playingXI")
  .populate("team2.playingXI")
  .populate("team1.captain")
  .populate("team2.captain")
  .populate("team1.wicketkeeper")
  .populate("team2.wicketkeeper")
  .sort({ createdAt: -1 });
    res.status(200).json(matches);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch matches",
      error: error.message
    });
  }

};

// Get ball-by-ball history
export const getMatchBalls = async (req, res) => {
  try {
    const { id } = req.params;

    const since = Number(req.query.since ?? 0);

    if (!Number.isSafeInteger(since) || since < 0) {
      return res.status(400).json({
        message: "Invalid since value"
      });
    }

    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    const match = await Match.findOne(
      isObjectId
        ? {
            $or: [
              { publicId: id },
              { _id: id }
            ]
          }
        : { publicId: id }
    ).select("_id");

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const balls = await Ball.find({
      matchId: match._id,
      seq: { $gt: since }
    }).sort({ seq: 1 });

    res.status(200).json({ balls });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch balls",
      error: error.message
    });
  }
};
export const getRecentBalls = async (req, res) => {
  try {
    const { id } = req.params;

    const balls = await Ball.find({ matchId: id })
      .sort({ seq: -1 })
      .limit(6)
      .select("seq innings over ball runs extras extraType isWicket wicketType commentary");

    res.status(200).json({
      recentBalls: balls.reverse()
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch recent balls",
      error: error.message
    });
  }
};
// Create demo match
export const createDemoMatch = async (req, res) => {
  try {
    const existingMatch = await Match.findOne({
      name: "India vs Australia"
    });

    if (existingMatch) {
      return res.status(200).json({
        message: "Demo match already exists",
        match: existingMatch
      });
    }

    const match = await Match.create({
      name: "India vs Australia",
      team1: {
        name: "India",
        shortName: "IND"
      },
      team2: {
        name: "Australia",
        shortName: "AUS"
      },
      status: "live",
      currentInnings: 1,
      currentOver: 0
    });

    res.status(201).json({
      message: "Demo match created successfully",
      match
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create demo match",
      error: error.message
    });
  }
};

// Assign players to a team
export const assignPlayersToTeam = async (req, res) => {
  try {
    const { id } = req.params;
    const { team, playerIds } = req.body;

    if (!["team1", "team2"].includes(team)) {
      return res.status(400).json({
        message: "Team must be team1 or team2"
      });
    }

    if (!Array.isArray(playerIds)) {
      return res.status(400).json({
        message: "playerIds must be an array"
      });
    }

    const match = await Match.findById(id);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const uniquePlayerIds = [...new Set(playerIds)];

    const players = await Player.find({
      _id: { $in: uniquePlayerIds }
    });

    if (players.length !== uniquePlayerIds.length) {
      return res.status(400).json({
        message: "One or more players not found"
      });
    }

    match[team].players = uniquePlayerIds;

    await match.save();

    const updatedMatch = await Match.findById(id)
      .populate("team1.players")
      .populate("team2.players");

    res.status(200).json({
      message: "Players assigned successfully",
      team: updatedMatch[team]
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to assign players",
      error: error.message
    });
  }
};

// Set Playing XI, Captain and Wicketkeeper
export const setPlayingXI = async (req, res) => {
  try {
    const { id } = req.params;
    const { team, playingXI, captain, wicketkeeper } = req.body;

    // Validate team
    if (!["team1", "team2"].includes(team)) {
      return res.status(400).json({
        message: "Team must be team1 or team2"
      });
    }

    // Validate Playing XI
    if (!Array.isArray(playingXI) || playingXI.length !== 11) {
      return res.status(400).json({
        message: "Playing XI must contain exactly 11 players"
      });
    }

    const uniqueIds = [...new Set(playingXI)];

    if (uniqueIds.length !== 11) {
      return res.status(400).json({
        message: "Duplicate players are not allowed"
      });
    }

    const match = await Match.findById(id);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const selectedTeam = match[team];

    // All selected players must belong to squad
    const squadIds = selectedTeam.players.map(
      playerId => playerId.toString()
    );

    const validSquad = uniqueIds.every(
      playerId => squadIds.includes(playerId)
    );

    if (!validSquad) {
      return res.status(400).json({
        message: "Playing XI must contain only squad players"
      });
    }

    // Validate captain and wicketkeeper
    if (!captain || !uniqueIds.includes(captain)) {
      return res.status(400).json({
        message: "Captain must be selected from Playing XI"
      });
    }

    if (!wicketkeeper || !uniqueIds.includes(wicketkeeper)) {
      return res.status(400).json({
        message: "Wicketkeeper must be selected from Playing XI"
      });
    }

    selectedTeam.playingXI = uniqueIds;
    selectedTeam.captain = captain;
    selectedTeam.wicketkeeper = wicketkeeper;

    await match.save();

    const updatedMatch = await Match.findById(id)
      .populate("team1.playingXI")
      .populate("team2.playingXI")
      .populate("team1.captain")
      .populate("team2.captain")
      .populate("team1.wicketkeeper")
      .populate("team2.wicketkeeper");

    res.status(200).json({
      message: "Playing XI saved successfully",
      team: updatedMatch[team]
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to set Playing XI",
      error: error.message
    });
  }
};
export const conductToss = async (req, res) => {
  try {
    const { id } = req.params;
    const { winner, decision } = req.body;

    if (!["team1", "team2"].includes(winner)) {
      return res.status(400).json({
        message: "Invalid toss winner"
      });
    }

    if (!["bat", "bowl"].includes(decision)) {
      return res.status(400).json({
        message: "Decision must be bat or bowl"
      });
    }

    const match = await Match.findById(id);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    if (match.status !== "upcoming") {
      return res.status(400).json({
        message: "Toss can only be conducted before the match starts"
      });
    }

    if (match.toss.completed) {
      return res.status(400).json({
        message: "Toss has already been completed"
      });
    }

    match.toss.winner = winner;
    match.toss.decision = decision;
    match.toss.completed = true;

    await match.save();

    res.status(200).json({
      message: "Toss conducted successfully",
      toss: match.toss
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to conduct toss",
      error: error.message
    });
  }
};
export const startMatch = async (req, res) => {
  try {
    const { id } = req.params;

    const match = await Match.findById(id);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    if (match.status !== "upcoming") {
      return res.status(400).json({
        message: "Match is not in upcoming status"
      });
    }

    if (!match.toss || !match.toss.completed) {
      return res.status(400).json({
        message: "Please conduct toss before starting the match"
      });
    }
    // Validate Playing XI
if (
  match.team1.playingXI.length !== 11 ||
  match.team2.playingXI.length !== 11
) {
  return res.status(400).json({
    message: "Both teams must have 11 players in Playing XI"
  });
}

// Validate captains and wicketkeepers
// Validate captains and wicketkeepers
const hasValidTeamLeaders = (team) => {
  const playingXI = team.playingXI || [];

  return (
    team.captain &&
    team.wicketkeeper &&
    playingXI.some(
      player => player.toString() === team.captain.toString()
    ) &&
    playingXI.some(
      player => player.toString() === team.wicketkeeper.toString()
    )
  );
};

if (
  !hasValidTeamLeaders(match.team1) ||
  !hasValidTeamLeaders(match.team2)
) {
  return res.status(400).json({
    message: "Captain and wicketkeeper must be selected in Playing XI"
  });
}

    const battingTeam =
      match.toss.decision === "bat"
        ? match.toss.winner
        : match.toss.winner === "team1"
          ? "team2"
          : "team1";

    const bowlingTeam =
      battingTeam === "team1" ? "team2" : "team1";

    match.status = "live";
    match.currentInnings = 1;
    match.currentOver = 0;
    match.totalRuns = 0;
    match.wickets = 0;
    match.legalBalls = 0;

    match.innings1 = {
      runs: 0,
      extras: 0,
      wickets: 0,
      legalBalls: 0
    };

    match.innings2 = {
      runs: 0,
      extras: 0,
      wickets: 0,
      legalBalls: 0
    };
    match.battingState = {
  striker: null,
  nonStriker: null,
  currentBowler: null,
  nextBatterIndex: 2
};

    await match.save();
startSimulation(id);
    res.status(200).json({
      message: "Match started successfully",
      battingTeam,
      bowlingTeam,
      match
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to start match",
      error: error.message
    });
  }
};
export const getLiveScore = async (req, res) => {
  try {
    const { id } = req.params;

    const match = await Match.findById(id)
      .populate("team1.playingXI")
      .populate("team2.playingXI");

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const innings =
      match.currentInnings === 1
        ? match.innings1
        : match.innings2;

    const overs = Math.floor(innings.legalBalls / 6);
    const balls = innings.legalBalls % 6;

    const runRate =
      innings.legalBalls > 0
        ? (innings.runs / (innings.legalBalls / 6)).toFixed(2)
        : "0.00";

    res.status(200).json({
      matchName: match.name,
      status: match.status,
      currentInnings: match.currentInnings,
      score: innings.runs,
      wickets: innings.wickets,
      overs: `${overs}.${balls}`,
      extras: innings.extras,
      runRate,
      target: match.target
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch live score",
      error: error.message
    });
  }
};
export const getLiveMatch = async (req, res) => {
  try {
    const { id } = req.params;

    const match = await Match.findById(id)
      .populate("team1.playingXI")
      .populate("team2.playingXI");

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const innings =
      match.currentInnings === 1
        ? match.innings1
        : match.innings2;


let battingTeamKey = null;
let bowlingTeamKey = null;

if (
  match.toss?.completed &&
  match.toss.winner &&
  match.toss.decision
) {
  const firstInningsBattingTeam =
    match.toss.decision === "bat"
      ? match.toss.winner
      : match.toss.winner === "team1"
        ? "team2"
        : "team1";

  battingTeamKey =
    match.currentInnings === 1
      ? firstInningsBattingTeam
      : firstInningsBattingTeam === "team1"
        ? "team2"
        : "team1";

  bowlingTeamKey =
    battingTeamKey === "team1" ? "team2" : "team1";
}

const battingTeam = battingTeamKey
  ? match[battingTeamKey]
  : null;

const bowlingTeam = bowlingTeamKey
  ? match[bowlingTeamKey]
  : null;


    const overs = Math.floor(innings.legalBalls / 6);
    const balls = innings.legalBalls % 6;

    const runRate =
      innings.legalBalls > 0
        ? (innings.runs / (innings.legalBalls / 6)).toFixed(2)
        : "0.00";

    const recentBalls = await Ball.find({ matchId: id })
      .sort({ seq: -1 })
      .limit(6)
      .select("seq innings over ball runs extras extraType isWicket wicketType commentary");

    res.status(200).json({
      match: {
  name: match.name,
  status: match.status,
  team1: match.team1,
  team2: match.team2,
  battingTeam,
  bowlingTeam
},
      score: {
        currentInnings: match.currentInnings,
        runs: innings.runs,
        wickets: innings.wickets,
        overs: `${overs}.${balls}`,
        extras: innings.extras,
        runRate,
        target: match.target
      },
      recentBalls: recentBalls.reverse()
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch live match",
      error: error.message
    });
  }
};
// Get player statistics for a match
export const getPlayerStats = async (req, res) => {
  try {
    const { id } = req.params;

    const match = await Match.findById(id)
      .populate("battingState.striker", "name role")
      .populate("battingState.nonStriker", "name role")
      .populate("battingState.currentBowler", "name role");

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const balls = await Ball.find({ matchId: id })
      .populate("batsman", "name")
      .populate("bowler", "name")
      .sort({ seq: 1 });

    const battingStats = {};
    const bowlingStats = {};

    balls.forEach((ball) => {
      // Batting statistics
      if (ball.batsman) {
        const playerId = ball.batsman._id.toString();

        if (!battingStats[playerId]) {
          battingStats[playerId] = {
            player: ball.batsman.name,
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0
          };
        }

        battingStats[playerId].runs += ball.batsmanRuns || 0;
        battingStats[playerId].balls += ball.ballsFaced || 0;

        if (ball.batsmanRuns === 4) {
          battingStats[playerId].fours += 1;
        }

        if (ball.batsmanRuns === 6) {
          battingStats[playerId].sixes += 1;
        }
      }

      // Bowling statistics
      if (ball.bowler) {
        const playerId = ball.bowler._id.toString();

        if (!bowlingStats[playerId]) {
          bowlingStats[playerId] = {
            player: ball.bowler.name,
            runs: 0,
            wickets: 0,
            legalBalls: 0
          };
        }

        bowlingStats[playerId].runs += ball.bowlerRuns || 0;
        bowlingStats[playerId].legalBalls +=
          ball.isLegalDelivery ? 1 : 0;

        if (ball.isWicket) {
          bowlingStats[playerId].wickets += 1;
        }
      }
    });
    // Calculate batting strike rate
Object.values(battingStats).forEach((stats) => {
  stats.strikeRate =
    stats.balls > 0
      ? Number(
          ((stats.runs / stats.balls) * 100).toFixed(2)
        )
      : 0;
});
    // Convert legal balls into cricket overs notation
    Object.values(bowlingStats).forEach((stats) => {
      const overs = Math.floor(stats.legalBalls / 6);
      const remainingBalls = stats.legalBalls % 6;

      stats.overs = `${overs}.${remainingBalls}`;
      stats.economy =
  stats.legalBalls > 0
    ? Number(
        (stats.runs / (stats.legalBalls / 6)).toFixed(2)
      )
    : 0;
      delete stats.legalBalls;
    });

    res.status(200).json({
      striker: match.battingState.striker,
      nonStriker: match.battingState.nonStriker,
      currentBowler: match.battingState.currentBowler,
      battingStats,
      bowlingStats
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch player statistics",
      error: error.message
    });
  }
};