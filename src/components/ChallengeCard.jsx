import React from 'react';
import Card from './Card';

const ChallengeCard = ({ challenge, onComplete, isCompleted }) => {
  return (
    <Card className="text-center">
      <h3 style={{ color: 'var(--color-text)' }}>Today's Challenge</h3>
      <p style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '1rem 0' }}>
        {challenge}
      </p>
      <button 
        className="btn" 
        onClick={onComplete} 
        disabled={isCompleted}
        style={{ 
          backgroundColor: isCompleted ? 'var(--color-success)' : 'var(--color-primary)',
          cursor: isCompleted ? 'default' : 'pointer'
        }}
      >
        {isCompleted ? 'Completed! 🌿' : 'Mark as Complete'}
      </button>
    </Card>
  );
};

export default ChallengeCard;
