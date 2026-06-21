// Contextual translation factors
const CONTEXT_FACTORS = {
  tree: 21, // 1 mature tree absorbs ~21 kg CO2 per year
  balloon: 0.015, // 1 balloon holds ~15g (0.015kg) of gas
  phoneCharge: 0.008, // 1 smartphone charge is ~0.008 kg CO2
  milesDriven: 0.4, // 1 mile driven is ~0.4 kg CO2
};

/**
 * Contextualizes kg of CO2 into tangible metrics.
 * @param {number} kgCO2 - The amount of CO2 in kg.
 * @returns {Array} Array of contextualized strings.
 */
export const contextualizeEmissions = (kgCO2) => {
  if (!kgCO2 || kgCO2 <= 0) return ["You haven't emitted any trackable carbon yet!"];

  const trees = Math.round(kgCO2 / CONTEXT_FACTORS.tree);
  const balloons = Math.round(kgCO2 / CONTEXT_FACTORS.balloon);
  const charges = Math.round(kgCO2 / CONTEXT_FACTORS.phoneCharge);
  
  const contexts = [];
  
  if (trees >= 1) {
    contexts.push(`Your emissions equal the annual carbon absorption of ${trees} mature trees.`);
  } else {
    contexts.push(`Your emissions equal filling ${balloons} party balloons with pure carbon gas.`);
  }

  contexts.push(`That's equivalent to charging a smartphone ${charges} times.`);
  
  return contexts;
};

/**
 * Contextualizes savings.
 * @param {number} savedKgCO2 - The amount of CO2 saved.
 */
export const contextualizeSavings = (savedKgCO2) => {
  if (!savedKgCO2 || savedKgCO2 <= 0) return "Start reducing to see your impact!";
  const balloons = Math.round(savedKgCO2 / CONTEXT_FACTORS.balloon);
  return `You saved enough carbon to fill ${balloons} party balloons!`;
};
