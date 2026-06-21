import React from 'react';
import Card from './Card';
import { contextualizeEmissions } from '../utils/contextualizer';

const ContextualVisual = ({ kgCO2 }) => {
  const visualLines = contextualizeEmissions(kgCO2);

  return (
    <Card className="mt-2 text-center">
      <h3>Contextual Impact</h3>
      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
        Your total footprint: <span style={{ color: 'var(--color-error)' }}>{kgCO2} kg CO₂</span>
      </p>
      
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
};

export default ContextualVisual;
