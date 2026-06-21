// Standard emission factors (approximate kg CO2e per unit)
const EMISSION_FACTORS = {
  travel: 0.19, // per km for average car
  fuel: 2.31, // per liter of petrol
  meat: 0.05, // per gram of beef/meat average
  electricity: 0.4, // per kWh
  shopping: 0.1, // per dollar spent
};

/**
 * Calculates carbon emissions based on user inputs.
 * @param {Object} inputs - The user inputs for tracking.
 * @param {number} inputs.travel - Distance traveled in km.
 * @param {number} inputs.fuel - Fuel consumed in liters.
 * @param {number} inputs.meat - Meat consumed in grams.
 * @param {number} inputs.electricity - Electricity spent in kWh.
 * @param {number} inputs.shopping - Shopping expense in $.
 * @returns {number} Total kg of CO2 emitted.
 */
export const calculateEmissions = (inputs) => {
  const travelEmissions = (inputs.travel || 0) * EMISSION_FACTORS.travel;
  const fuelEmissions = (inputs.fuel || 0) * EMISSION_FACTORS.fuel;
  const meatEmissions = (inputs.meat || 0) * EMISSION_FACTORS.meat;
  const electricityEmissions = (inputs.electricity || 0) * EMISSION_FACTORS.electricity;
  const shoppingEmissions = (inputs.shopping || 0) * EMISSION_FACTORS.shopping;

  const total = travelEmissions + fuelEmissions + meatEmissions + electricityEmissions + shoppingEmissions;
  return Number(total.toFixed(2));
};
