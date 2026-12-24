import mongoose from "mongoose";

const commentarySchema = new mongoose.Schema(
  {
    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true
    },
    ballId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Ball",
      required: true
    },
    text: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["ai", "system"],
      default: "ai"
    }
  },
  { timestamps: true }
);

const Commentary = mongoose.model("Commentary", commentarySchema);

export default Commentary;