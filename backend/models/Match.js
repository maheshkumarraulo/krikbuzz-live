
import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    shortName: { type: String, required: true },

    players: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player"
      }
    ],

    playingXI: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Player"
      }
    ],

    captain: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      default: null
    },

    wicketkeeper: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Player",
      default: null
    }
  },
  { _id: false }
);

const matchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    publicId: {
  type: String,
  unique: true,
  sparse: true,
  trim: true
},

    team1: {
      type: teamSchema,
      required: true
    },

    team2: {
      type: teamSchema,
      required: true
    },

    status: {
      type: String,
      enum: ["upcoming", "live", "completed"],
      default: "upcoming"
    },
    toss: {
  winner: {
    type: String,
    enum: ["team1", "team2"],
    default: null
  },
  decision: {
    type: String,
    enum: ["bat", "bowl"],
    default: null
  },
  completed: {
    type: Boolean,
    default: false
  }
},

    currentInnings: { type: Number, default: 1 },
    currentOver: { type: Number, default: 0 },
    battingState: {
  striker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Player",
    default: null
  },

  nonStriker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Player",
    default: null
  },

  currentBowler: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Player",
    default: null
  },

  nextBatterIndex: {
    type: Number,
    default: 2
  }
},

    totalRuns: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    legalBalls: { type: Number, default: 0 },

    maxOvers: { type: Number, default: 20 },

    innings1: {
      runs: { type: Number, default: 0 },
      extras: { type: Number, default: 0 },
      wickets: { type: Number, default: 0 },
      legalBalls: { type: Number, default: 0 }
    },

    innings2: {
      runs: { type: Number, default: 0 },
      extras: { type: Number, default: 0 },
      wickets: { type: Number, default: 0 },
      legalBalls: { type: Number, default: 0 }
    },

    target: { type: Number, default: null }
  },
  { timestamps: true }
);

const Match = mongoose.model("Match", matchSchema);

export default Match;
