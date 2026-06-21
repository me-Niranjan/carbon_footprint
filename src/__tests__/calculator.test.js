import { describe, it, expect } from 'vitest';
import { calculateEmissions } from './calculator';

describe('calculator logic', () => {
  it('calculates total emissions correctly', () => {
    const inputs = {
      travel: 10, // 10 * 0.19 = 1.9
      fuel: 5,    // 5 * 2.31 = 11.55
      meat: 200,  // 200 * 0.05 = 10.0
      electricity: 15, // 15 * 0.4 = 6.0
      shopping: 50,    // 50 * 0.1 = 5.0
    };
    // Total: 1.9 + 11.55 + 10.0 + 6.0 + 5.0 = 34.45
    expect(calculateEmissions(inputs)).toBe(34.45);
  });

  it('handles missing inputs by defaulting to zero', () => {
    const inputs = {
      travel: 10,
    };
    // 10 * 0.19 = 1.9
    expect(calculateEmissions(inputs)).toBe(1.9);
  });
});
