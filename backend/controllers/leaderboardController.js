import Prediction from "../models/Prediction.js";

export const getLeaderboard = async (req, res) => {
  try {
    const { id: matchId } = req.params;

    const leaderboard = await Prediction.aggregate([
      {
        $match: {
          matchId: (await import("mongoose")).default.Types.ObjectId.createFromHexString(matchId)
        }
      },
      {
        $group: {
          _id: "$userId",
          totalPoints: { $sum: "$points" },
          totalPredictions: { $sum: 1 }
        }
      },
      {
        $sort: { totalPoints: -1 }
      },
      {
        $limit: 20
      }
    ]);

    res.status(200).json({ leaderboard });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch leaderboard",
      error: error.message
    });
  }
};