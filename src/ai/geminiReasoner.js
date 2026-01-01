function geminiReasoner(usage) {
  // Simulated Gemini reasoning logic
  if (usage.unitsUsed > 1000) {
    return {
      approved: true,
      reason: "High compute usage detected",
      amountUSDC: 0.05
    };
  }

  return {
    approved: false,
    reason: "Usage below billing threshold",
    amountUSDC: 0
  };
}

module.exports = geminiReasoner;
