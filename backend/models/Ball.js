import mongoose from "mongoose";

const ballSchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true
    },
    seq: {
      type: Number,
      required: true
    },
    innings: {
      type: Number,
      required: true
    },
    over: {
      type: Number,
      required: true
    },
    ball: {
      type: Number,
      required: true
    },
    isLegalDelivery: {
  type: Boolean,
  default: true
},
batsman: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Player",
  default: null
},
bowler: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Player",
  default: null
},
    runs: {
      type: Number,
      default: 0
    },
    bowlerRuns: {
  type: Number,
  default: 0
},
batsmanRuns: {
  type: Number,
  default: 0
},
ballsFaced: {
  type: Number,
  default: 0
},
    extras: {
      type: Number,
      default: 0
    },
    extraType: {
      type: String,
      enum: ["wide", "no-ball", "bye", "leg-bye", null],
      default: null
    },
    isWicket: {
      type: Boolean,
      default: false
    },
    wicketType: String,
    commentary: String
  },
  { timestamps: true }
);

// Each match must have a unique sequence number.
ballSchema.index({ matchId: 1, seq: 1 }, { unique: true });

const Ball = mongoose.model("Ball", ballSchema);

export default Ball;