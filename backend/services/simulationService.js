
import mongoose from "mongoose";
import Match from "../models/Match.js";
import Ball from "../models/Ball.js";
import Player from "../models/Player.js";
const getBattingAndBowlingTeams = (match) => {
  const firstBattingTeam =
    match.toss.decision === "bat"
      ? match.toss.winner
      : match.toss.winner === "team1"
        ? "team2"
        : "team1";

  const battingTeamKey =
    match.currentInnings === 1
      ? firstBattingTeam
      : firstBattingTeam === "team1"
        ? "team2"
        : "team1";

  const bowlingTeamKey =
    battingTeamKey === "team1" ? "team2" : "team1";

  return {
    battingTeam: match[battingTeamKey],
    bowlingTeam: match[bowlingTeamKey]
  };
};
const initializeBattingState = async (
  match,
  battingTeam,
  bowlingTeam
) => {
  if (!match.battingState.striker) {
    match.battingState.striker = battingTeam.playingXI[0];
  }

  if (!match.battingState.nonStriker) {
    match.battingState.nonStriker = battingTeam.playingXI[1];
  }

  if (!match.battingState.currentBowler) {
    match.battingState.currentBowler =
      await selectBowler(bowlingTeam);
  }
};
const selectBowler = async (
  bowlingTeam,
  previousBowler = null
) => {
  const eligibleBowlers = await Player.find({
    _id: {
      $in: bowlingTeam.playingXI,
      ...(previousBowler && {
        $ne: previousBowler
      })
    },
    role: { $in: ["bowler", "all-rounder"] }
  }).select("_id");

  if (!previousBowler && eligibleBowlers.length < 2) {
  throw new Error(
    "At least 2 eligible bowlers are required"
  );
}

if (eligibleBowlers.length === 0) {
  throw new Error("No eligible bowler found");
}

  const randomIndex = Math.floor(
    Math.random() * eligibleBowlers.length
  );

  return eligibleBowlers[randomIndex]._id;
};
export const simulateBall = async (matchId) => {  const session = await mongoose.startSession();

  let simulationResult = null;

  try {
    await session.withTransaction(async () => {
      const match = await Match.findById(matchId).session(session);

      if (!match || match.status !== "live") {
        simulationResult = null;
        return;
      }

      const inningsKey = `innings${match.currentInnings}`;
      const innings = match[inningsKey];
      const { battingTeam, bowlingTeam } =
  getBattingAndBowlingTeams(match);

if (
  !battingTeam?.playingXI ||
  battingTeam.playingXI.length !== 11 ||
  !bowlingTeam?.playingXI ||
  bowlingTeam.playingXI.length !== 11
) {
  throw new Error("Both teams must have a valid Playing XI");
}

await initializeBattingState(
  match,
  battingTeam,
  bowlingTeam
);
      // Restore existing first innings data
      if (
        match.currentInnings === 1 &&
        innings.legalBalls === 0 &&
        match.legalBalls > 0
      ) {
        innings.runs = match.totalRuns;
        innings.wickets = match.wickets;
        innings.legalBalls = match.legalBalls;
      }

      const maxBalls = match.maxOvers * 6;

      // Check innings completion
      if (
        innings.wickets >= 10 ||
        innings.legalBalls >= maxBalls
      ) {
        if (match.currentInnings === 1) {
          match.target = innings.runs + 1;
          match.currentInnings = 2;
          match.totalRuns = 0;
          match.wickets = 0;
          match.legalBalls = 0;
          match.currentOver = 0;
          match.battingState.striker = null;
match.battingState.nonStriker = null;
match.battingState.currentBowler = null;
match.battingState.nextBatterIndex = 2;

          await match.save({ session });

          simulationResult = { inningsChanged: true };
          return;
        }

        match.status = "completed";
        await match.save({ session });

        simulationResult = null;
        return;
      }

      // Generate random delivery
      const outcomes = [
        { type: "normal", runs: 0, extras: 0 },
        { type: "normal", runs: 1, extras: 0 },
        { type: "normal", runs: 2, extras: 0 },
        { type: "normal", runs: 4, extras: 0 },
        { type: "normal", runs: 6, extras: 0 },
        { type: "wide", runs: 0, extras: 1 },
        { type: "no-ball", runs: 0, extras: 1 },
        { type: "bye", runs: 0, extras: 1 },
        { type: "leg-bye", runs: 0, extras: 1 },
        { type: "wicket", runs: 0, extras: 0 }
      ];

const outcome =
  outcomes[Math.floor(Math.random() * outcomes.length)];

      const isWicket = outcome.type === "wicket";
      const isLegalDelivery =
        !["wide", "no-ball"].includes(outcome.type);

      const totalBallRuns = outcome.runs + outcome.extras;
      const bowlerRuns =
  outcome.runs +
  (["wide", "no-ball"].includes(outcome.type)
    ? outcome.extras
    : 0);

      const lastBall = await Ball.findOne({ matchId })
        .sort({ seq: -1 })
        .session(session);

      const seq = lastBall ? lastBall.seq + 1 : 1;

      const over = Math.floor(innings.legalBalls / 6);
      const ballNumber = (innings.legalBalls % 6) + 1;

      const ball = new Ball({
        matchId,
        seq,
        innings: match.currentInnings,
          batsman: match.battingState.striker,
  bowler: match.battingState.currentBowler,
        over,
        ball: ballNumber,
       isLegalDelivery,
runs: outcome.runs,
bowlerRuns,
batsmanRuns: outcome.runs,
ballsFaced: outcome.type === "wide" ? 0 : 1,
extras: outcome.extras,
        extraType:
          ["wide", "no-ball", "bye", "leg-bye"].includes(outcome.type)
            ? outcome.type
            : null,
        isWicket,
        commentary: isWicket
          ? "The batter is OUT!"
          : outcome.type === "normal"
            ? `${outcome.runs} runs scored.`
            : `${outcome.type} delivery. ${totalBallRuns} extra run(s).`
      });

      await ball.save({ session });

      // Update innings score
      innings.runs += totalBallRuns;
    // Rotate strike after odd completed runs
const completedRuns =
  outcome.runs +
  (["bye", "leg-bye"].includes(outcome.type)
    ? outcome.extras
    : 0);

if (completedRuns % 2 === 1) {
  const oldStriker = match.battingState.striker;

  match.battingState.striker =
    match.battingState.nonStriker;

  match.battingState.nonStriker = oldStriker;
}
      innings.extras += outcome.extras;

      if (isLegalDelivery) {
        innings.legalBalls += 1;
        // Select a new bowler after every completed over
// Select a new eligible bowler after every completed over
if (
  innings.legalBalls > 0 &&
  innings.legalBalls % 6 === 0
) {
  const previousBowler =
    match.battingState.currentBowler;

  match.battingState.currentBowler =
    await selectBowler(
      bowlingTeam,
      previousBowler
    );
}    }
      // Change strike at the end of an over

      if (isWicket) {
  innings.wickets += 1;

  const nextBatter =
    battingTeam.playingXI[
      match.battingState.nextBatterIndex
    ];

  match.battingState.nextBatterIndex += 1;

  if (nextBatter && innings.wickets < 10) {
    match.battingState.striker = nextBatter;
  }
}
// Change strike at the end of a completed over
if (
  isLegalDelivery &&
  innings.legalBalls > 0 &&
  innings.legalBalls % 6 === 0
) {
  const oldStriker = match.battingState.striker;

  match.battingState.striker =
    match.battingState.nonStriker;

  match.battingState.nonStriker = oldStriker;
}
// Change strike at the end of an over


      // Update current scoreboard
      match.totalRuns = innings.runs;
      match.wickets = innings.wickets;
      match.legalBalls = innings.legalBalls;
      match.currentOver = Math.floor(innings.legalBalls / 6);

      // Check second innings target
      if (
        match.currentInnings === 2 &&
        match.totalRuns >= match.target
      ) {
        match.status = "completed";
      }

      await match.save({ session });

      simulationResult = ball;
    });

    return simulationResult;

  } catch (error) {
    console.error("Transaction failed:", error.message);
    throw error;

  } finally {
    await session.endSession();
  }
};
