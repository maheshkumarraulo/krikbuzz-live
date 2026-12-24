const matchClients = new Map();

export const registerMatchClient = (matchId, ws) => {
  if (!matchClients.has(matchId)) {
    matchClients.set(matchId, new Set());
  }

  matchClients.get(matchId).add(ws);
};

export const unregisterMatchClient = (matchId, ws) => {
  const clients = matchClients.get(matchId);

  if (!clients) return;

  clients.delete(ws);

  if (clients.size === 0) {
    matchClients.delete(matchId);
  }
};

export const broadcastBall = (matchId, ball) => {
  const clients = matchClients.get(matchId);

  if (!clients) return;

  const ballData =
    typeof ball.toObject === "function"
      ? ball.toObject()
      : ball;

  for (const ws of clients) {
    if (ws.readyState !== 1) continue;

    if (ws.isReplaying) {
      ws.pendingLiveBalls.push(ballData);
    } else {
      ws.send(
        JSON.stringify({
          type: "ball",
          ...ballData
        })
      );
    }
  }
};