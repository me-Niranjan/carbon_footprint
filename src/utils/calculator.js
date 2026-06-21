// Standard emission factors (approximate kg CO2e per unit)
const EMISSION_FACTORS = {
  transport: {
    car: 0.19, // per km
    bus: 0.10, // per km
    train: 0.04, // per km
    flight: 0.25, // per km
  },
  diet: {
    vegan: 2.0, // average kg CO2 per day
    vegetarian: 3.8,
    average: 5.6,
    meat_heavy: 7.2,
  },
  electricity: 0.4, // per kWh
  shopping: 0.1, // per dollar spent
};

/**
 * Calculates carbon emissions based on user inputs.
 * @param {Object} inputs - The user inputs for tracking.
 * @param {string} inputs.transportMode - "car", "bus", "train", "flight"
 * @param {number} inputs.distance - Distance traveled in km.
 * @param {string} inputs.diet - "vegan", "vegetarian", "average", "meat_heavy"
 * @param {number} inputs.electricity - Electricity spent in kWh.
 * @param {number} inputs.shopping - Shopping expense in $.
 * @returns {number} Total kg of CO2 emitted.
 */
export const calculateEmissions = (inputs) => {
  const { transportMode = 'car', distance = 0, diet = 'average', electricity = 0, shopping = 0 } = inputs;
  
  const travelEmissions = distance * (EMISSION_FACTORS.transport[transportMode] || EMISSION_FACTORS.transport.car);
  const dietEmissions = EMISSION_FACTORS.diet[diet] || EMISSION_FACTORS.diet.average;
  const electricityEmissions = electricity * EMISSION_FACTORS.electricity;
  const shoppingEmissions = shopping * EMISSION_FACTORS.shopping;

  const total = travelEmissions + dietEmissions + electricityEmissions + shoppingEmissions;
  return Number(total.toFixed(2));
};
