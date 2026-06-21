import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import Card from './Card';
import { contextualizeEmissions } from '../utils/contextualizer';

const ContextualVisual = React.memo(({ kgCO2, previousKgCO2 = null }) => {
  // Memoize the mapping computation for efficiency
  const visualLines = useMemo(() => contextualizeEmissions(kgCO2), [kgCO2]);

  const difference = useMemo(() => {
    if (previousKgCO2 !== null && previousKgCO2 > 0) {
      return Number((previousKgCO2 - kgCO2).toFixed(2));
    }
    return 0;
  }, [kgCO2, previousKgCO2]);

  return (
    <Card className="mt-2 text-center">
      <h3>Contextual Impact</h3>
      <p aria-live="polite" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
        Your total footprint: <span style={{ color: 'var(--color-error)' }}>{kgCO2} kg CO₂</span>
      </p>
      
      {difference > 0 && (
        <p aria-live="polite" style={{ color: 'var(--color-success)', fontWeight: 'bold', fontSize: '1.1rem' }}>
          🎉 You've reduced your footprint by {difference} kg CO₂ compared to your previous analysis!
        </p>
      )}

      {difference < 0 && (
        <p aria-live="polite" style={{ color: 'var(--color-error)', fontSize: '0.9rem' }}>
          Your footprint increased by {Math.abs(difference)} kg CO₂. Keep trying!
        </p>
      )}
      
      <div className="mt-1" style={{ fontSize: '1.1rem', backgroundColor: '#e8f5e9', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
        {visualLines.map((line, idx) => (
          <p key={idx} style={{ marginBottom: idx === visualLines.length - 1 ? 0 : '0.5rem' }}>
            {line.includes('tree') && '🌳 '}
            {line.includes('balloon') && '🎈 '}
            {line.includes('smartphone') && '📱 '}
            {line}
          </p>
        ))}
      </div>
    </Card>
  );
});

ContextualVisual.displayName = 'ContextualVisual';

ContextualVisual.propTypes = {
  kgCO2: PropTypes.number.isRequired,
  previousKgCO2: PropTypes.number
};

export default ContextualVisual;
