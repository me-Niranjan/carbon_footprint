import { describe, it, expect } from 'vitest';
import { contextualizeEmissions, contextualizeSavings } from '../utils/contextualizer';

describe('contextualizer logic', () => {
  it('contextualizes 42kg CO2 as 2 trees', () => {
    const contexts = contextualizeEmissions(42);
    expect(contexts[0]).toContain('2 mature trees');
  });

  it('contextualizes small CO2 as balloons', () => {
    const contexts = contextualizeEmissions(1.5);
    expect(contexts[0]).toContain('100 party balloons');
  });

  it('contextualizes savings', () => {
    const savings = contextualizeSavings(0.3);
    expect(savings).toContain('20 party balloons');
  });
});
