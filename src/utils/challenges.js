export const CHALLENGES = [
  { id: 1, text: "Go meatless today", points: 50, co2Reduction: 3.5 },
  { id: 2, text: "Unplug your home office before bed", points: 20, co2Reduction: 0.5 },
  { id: 3, text: "Take a 5-minute shorter shower", points: 30, co2Reduction: 1.2 },
  { id: 4, text: "Walk or bike instead of driving for one trip", points: 60, co2Reduction: 2.0 },
  { id: 5, text: "Use reusable bags for all shopping today", points: 15, co2Reduction: 0.3 },
  { id: 6, text: "Turn off lights in empty rooms", points: 10, co2Reduction: 0.4 },
  { id: 7, text: "Air dry your laundry instead of using the dryer", points: 45, co2Reduction: 2.4 },
  { id: 8, text: "Cook a fully plant-based meal", points: 40, co2Reduction: 2.8 },
  { id: 9, text: "Take public transit to work/school", points: 55, co2Reduction: 1.8 },
  { id: 10, text: "Switch to cold water for washing clothes", points: 35, co2Reduction: 1.5 },
];

/**
 * Gets a random challenge for the day.
 * @param {string} previousChallengeText - The text of the challenge from yesterday to ensure variation.
 * @returns {Object} A new challenge object.
 */
export const getDailyChallenge = (previousChallengeText) => {
  const availableChallenges = CHALLENGES.filter(c => c.text !== previousChallengeText);
  if (availableChallenges.length === 0) return CHALLENGES[0];
  const randomIndex = Math.floor(Math.random() * availableChallenges.length);
  return availableChallenges[randomIndex];
};

/**
 * Calculates total points based on completion and streak multiplier.
 * @param {Object} challenge - The completed challenge object.
 * @param {number} currentStreak - The user's current streak.
 * @returns {number} Points earned for this completion.
 */
export const calculatePoints = (challenge, currentStreak) => {
  if (!challenge) return 0;
  // Multiplier caps at 2.0x (10+ days streak)
  const multiplier = Math.min(1 + (currentStreak * 0.1), 2.0);
  return Math.round(challenge.points * multiplier);
};

/**
 * Calculates new streak based on completion.
 * @param {boolean} completed - Whether the user completed today's challenge.
 * @param {number} currentStreak - The user's current streak.
 * @returns {number} The updated streak.
 */
export const calculateStreak = (completed, currentStreak) => {
  if (completed) {
    return currentStreak + 1;
  }
  return 0; // streak broken
};
