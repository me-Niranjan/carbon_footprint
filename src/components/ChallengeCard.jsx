import React from 'react';
import PropTypes from 'prop-types';
import Card from './Card';

const ChallengeCard = React.memo(({ challengeText, points, co2Reduction, onComplete, isCompleted }) => {
  return (
    <Card className="text-center">
      <h3 style={{ color: 'var(--color-text)' }}>Today's Challenge</h3>
      <p style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '1rem 0' }}>
        {challengeText}
      </p>
      
      <div className="flex" style={{ justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <span className="badge" style={{ backgroundColor: 'var(--color-background)', border: '1px solid var(--color-accent)' }}>
          ⭐ {points} Points
        </span>
        <span className="badge" style={{ backgroundColor: 'var(--color-background)', border: '1px solid var(--color-success)' }}>
          🌍 -{co2Reduction} kg CO₂
        </span>
      </div>

      <button 
        className="btn" 
        onClick={onComplete} 
        disabled={isCompleted}
        aria-label={isCompleted ? 'Challenge completed' : 'Mark challenge as complete'}
        style={{ 
          backgroundColor: isCompleted ? 'var(--color-success)' : 'var(--color-primary)',
          cursor: isCompleted ? 'default' : 'pointer'
        }}
      >
        {isCompleted ? 'Completed! 🌿' : 'Mark as Complete'}
      </button>
    </Card>
  );
});

ChallengeCard.displayName = 'ChallengeCard';

ChallengeCard.propTypes = {
  challengeText: PropTypes.string.isRequired,
  points: PropTypes.number.isRequired,
  co2Reduction: PropTypes.number.isRequired,
  onComplete: PropTypes.func.isRequired,
  isCompleted: PropTypes.bool.isRequired,
};

export default ChallengeCard;
