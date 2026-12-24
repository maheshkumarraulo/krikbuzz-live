
const API_URL = `${import.meta.env.VITE_API_URL}/api`;
export const getLiveMatch = async (matchId) => {
  try {
    const response = await fetch(
      `${API_URL}/matches/${matchId}/live`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch live match");
    }

    return await response.json();

  } catch (error) {
    console.error("Live Match API Error:", error);
    throw error;
  }
};
export const getPlayerStats = async (matchId) => {
  try {
    const response = await fetch(
      `${API_URL}/matches/${matchId}/player-stats`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch player stats");
    }

    return await response.json();

  } catch (error) {
    console.error("Player Stats API Error:", error);
    throw error;
  }
};