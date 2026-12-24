const userMessages = new Map();

const chatRateLimit = (req, res, next) => {
  const userId = req.user.id;
  const currentTime = Date.now();

  const userData = userMessages.get(userId) || [];

  // Keep only messages from the last 10 seconds
  const recentMessages = userData.filter(
    (time) => currentTime - time < 10000
  );

  if (recentMessages.length >= 5) {
    return res.status(429).json({
      message: "Too many messages. Please wait 10 seconds."
    });
  }

  recentMessages.push(currentTime);
  userMessages.set(userId, recentMessages);

  next();
};

export default chatRateLimit;