
import { simulateBall } from "./simulationService.js";

const activeSimulations = new Map();

export const startSimulation = (matchId) => {
  if (activeSimulations.has(matchId)) return;

  console.log(`Simulation started for match: ${matchId}`);

  const runNextBall = async () => {
    if (!activeSimulations.has(matchId)) return;

    try {
      const result = await simulateBall(matchId);

      if (!result) {
        stopSimulation(matchId);
        return;
      }

      if (result.inningsChanged) {
        console.log(
          "First innings completed. Second innings started."
        );
      } else {
        console.log("New ball generated:", result.seq);
      }

    } catch (error) {
      console.error("Simulation Error:", error.message);
      stopSimulation(matchId);
      return;
    }

    if (activeSimulations.has(matchId)) {
      const timer = setTimeout(runNextBall, 3000);
      activeSimulations.set(matchId, timer);
    }
  };

  activeSimulations.set(matchId, true);
  runNextBall();
};

export const stopSimulation = (matchId) => {
  const timer = activeSimulations.get(matchId);

  if (timer && timer !== true) {
    clearTimeout(timer);
  }

  activeSimulations.delete(matchId);

  console.log(`Simulation stopped for match: ${matchId}`);
};
