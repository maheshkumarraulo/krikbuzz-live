
import { useEffect, useState } from "react";
import {
  getLiveMatch,
  getPlayerStats
} from "../services/matchService";
import "./LiveScoreboard.css";


const MATCH_ID = "6b2c9a75ab3fbfc52bb506ba";

function LiveScoreboard() {
  const [liveData, setLiveData] = useState(null);
  const [playerStats, setPlayerStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchScore = async () => {
      try {
        const data = await getLiveMatch(MATCH_ID);
        setLiveData(data);
        const stats = await getPlayerStats(MATCH_ID);
setPlayerStats(stats);
        setError("");
      } catch (err) {
        setError("Unable to load live match.");
      }
    };

    fetchScore();

    const interval = setInterval(fetchScore, 3000);

    return () => clearInterval(interval);
  }, []);

  if (error) return <p className="error-message">{error}</p>;

  if (!liveData) {
    return <p className="loading-message">Loading live score...</p>;
  }

  const { match, score, recentBalls } = liveData;

  
 console.log("LIVE MATCH DATA:", liveData); 

  const getBallLabel = (ball) => {
    if (ball.isWicket) return "W";
    if (ball.extraType === "wide") return "WD";
    if (ball.extraType === "no-ball") return "NB";
    return ball.runs + ball.extras;
  };

  
const getBallClass = (ball) => {
  if (ball.isWicket) return "wicket";
  if (ball.extraType === "wide" || ball.extraType === "no-ball") return "extra";
  if (ball.runs === 6) return "six";
  if (ball.runs === 4) return "four";
  if (ball.runs === 0) return "dot";
  return "normal";
};


  return (
    <div className="scoreboard-page">
      <div className="scoreboard-container">

        <header className="scoreboard-header">
          <h1>Krikbuzz <span>Live</span></h1>
          <p>LIVE CRICKET SCORECARD</p>
        </header>

        <section className="match-card">

          <div className="match-status">
            <span className="live-dot"></span>
            {match.status.toUpperCase()}
          </div>

          <div className="teams">
            <h2>{match.team1.shortName}</h2>
            <span className="vs">VS</span>
            <h2>{match.team2.shortName}</h2>
          </div>

          <div className="team-info">
  <p>
    Batting: <strong>{match.battingTeam?.shortName || "N/A"}</strong>
  </p>

  <p>
    Bowling: <strong>{match.bowlingTeam?.shortName || "N/A"}</strong>
  </p>
</div>

          <div className="main-score">
            <h1>{score.runs}/{score.wickets}</h1>
            <p>Overs: {score.overs}</p>
          </div>

          {score.target && (
            <p className="target">Target: {score.target}</p>
          )}

        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <p>Run Rate</p>
            <h2>{score.runRate}</h2>
          </div>

          <div className="stat-card">
            <p>Extras</p>
            <h2>{score.extras}</h2>
          </div>

          <div className="stat-card">
            <p>Innings</p>
            <h2>{score.currentInnings}</h2>
          </div>

        </section>
        <section className="player-stats-section">

  <h3>Current Players</h3>

  <div className="player-card">
    <p>Striker</p>
    <h4>{playerStats?.striker?.name || "N/A"}</h4>
  </div>

  <div className="player-card">
    <p>Non-Striker</p>
    <h4>{playerStats?.nonStriker?.name || "N/A"}</h4>
  </div>

  <div className="player-card">
    <p>Current Bowler</p>
    <h4>{playerStats?.currentBowler?.name || "N/A"}</h4>
  </div>
</section>

<section className="player-stats-section">
  <h3>Batting Statistics</h3>

  {Object.values(playerStats?.battingStats || {}).length === 0 ? (
    <p>No batting data available.</p>
  ) : (
    Object.values(playerStats.battingStats).map((player, index) => (
      <div className="player-card" key={index}>
        <h4>{player.player}</h4>
        <p>Runs: {player.runs}</p>
        <p>Balls: {player.balls}</p>
        <p>Fours: {player.fours}</p>
        <p>Sixes: {player.sixes}</p>
        <p>Strike Rate: {player.strikeRate}</p>
      </div>
    ))
  )}
</section>
<section className="player-stats-section">
  <h3>Bowling Statistics</h3>

  {Object.values(playerStats?.bowlingStats || {}).length === 0 ? (
    <p>No bowling data available.</p>
  ) : (
    Object.values(playerStats.bowlingStats).map((player, index) => (
      <div className="player-card" key={index}>
        <h4>{player.player}</h4>
        <p>Overs: {player.overs}</p>
        <p>Runs: {player.runs}</p>
        <p>Wickets: {player.wickets}</p>
        <p>Economy: {player.economy}</p>
      </div>
    ))
  )}
</section>

        <section className="recent-section">
          <h3>Recent Balls</h3>

          <div className="balls-container">
            {recentBalls.map((ball) => (
              <span
                key={ball._id}
                className={`ball ${getBallClass(ball)}`}
              >
                {getBallLabel(ball)}
              </span>
            ))}
          </div>
        </section>

        <footer className="scoreboard-footer">
          <p>Krikbuzz Live • Real-time Cricket Updates</p>
        </footer>

      </div>
    </div>
  );
}

export default LiveScoreboard;
