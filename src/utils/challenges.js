const CHALLENGES = [
  "Go meatless on Monday",
  "Unplug your home office before bed",
  "Take a 5-minute shorter shower",
  "Walk or bike instead of driving for one trip",
  "Use reusable bags for all shopping today",
  "Turn off lights in empty rooms",
  "Air dry your laundry instead of using the dryer",
  "Cook a plant-based meal for dinner",
  "Carpool or take public transit to work/school",
  "Switch to cold water for washing clothes",
];

/**
 * Gets a random challenge for the day.
 * @param {string} previousChallenge - The challenge from yesterday to ensure variation.
 * @returns {string} A new challenge string.
 */
export const getDailyChallenge = (previousChallenge) => {
  const availableChallenges = CHALLENGES.filter(c => c !== previousChallenge);
  const randomIndex = Math.floor(Math.random() * availableChallenges.length);
  return availableChallenges[randomIndex];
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
