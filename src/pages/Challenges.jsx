import { useState, useCallback } from 'react';
import ChallengeCard from '../components/ChallengeCard';
import { getDailyChallenge, calculatePoints, calculateStreak } from '../utils/challenges';

const Challenges = () => {
  const [challengeState, setChallengeState] = useState(() => {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem('challengeDate');
    const storedChallengeText = localStorage.getItem('currentChallengeText');
    const storedChallengePoints = localStorage.getItem('currentChallengePoints');
    const storedChallengeCO2 = localStorage.getItem('currentChallengeCO2');
    const storedCompleted = localStorage.getItem('challengeCompleted') === 'true';

    if (storedDate === today && storedChallengeText) {
      return {
        challenge: {
          text: storedChallengeText,
          points: Number(storedChallengePoints),
          co2Reduction: Number(storedChallengeCO2)
        },
        isCompleted: storedCompleted
      };
    } else {
      const newChallenge = getDailyChallenge(storedChallengeText);
      localStorage.setItem('challengeDate', today);
      localStorage.setItem('currentChallengeText', newChallenge.text);
      localStorage.setItem('currentChallengePoints', newChallenge.points.toString());
      localStorage.setItem('currentChallengeCO2', newChallenge.co2Reduction.toString());
      localStorage.setItem('challengeCompleted', 'false');
      
      // Streak reset logic handled separately in streak state initialization
      return { challenge: newChallenge, isCompleted: false };
    }
  });

  const [streak, setStreak] = useState(() => {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem('challengeDate');
    if (storedDate !== new Date(Date.now() - 86400000).toDateString() && storedDate !== today) {
      localStorage.setItem('streak', '0');
      return 0;
    }
    return Number(localStorage.getItem('streak') || 0);
  });

  const [points, setPoints] = useState(() => Number(localStorage.getItem('totalPoints') || 0));
  const [pointsEarnedToday, setPointsEarnedToday] = useState(0);

  const handleComplete = useCallback(() => {
    setChallengeState(prev => ({ ...prev, isCompleted: true }));
    localStorage.setItem('challengeCompleted', 'true');
    
    const newStreak = calculateStreak(true, streak);
    const earnedPoints = calculatePoints(challengeState.challenge, newStreak);
    const newTotalPoints = points + earnedPoints;
    
    setPointsEarnedToday(earnedPoints);
    setStreak(newStreak);
    setPoints(newTotalPoints);
    
    localStorage.setItem('streak', newStreak.toString());
    localStorage.setItem('totalPoints', newTotalPoints.toString());
    
    const storedCO2 = Number(localStorage.getItem('totalCO2'));
    if (storedCO2 && storedCO2 > 0) {
      const newCO2 = Math.max(0, storedCO2 - challengeState.challenge.co2Reduction);
      localStorage.setItem('totalCO2', newCO2.toString());
    }
  }, [challengeState.challenge, streak, points]);

  if (!challengeState.challenge) return <p>Loading...</p>;

  return (
    <div>
      <h1>Daily Challenges</h1>
      <p>Complete bite-sized tasks to build habits, earn points, and climb the leaderboard!</p>
      
      <div className="flex" style={{ gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px' }}>
          <ChallengeCard 
            challengeText={challengeState.challenge.text} 
            points={challengeState.challenge.points}
            co2Reduction={challengeState.challenge.co2Reduction}
            isCompleted={challengeState.isCompleted} 
            onComplete={handleComplete} 
          />
        </div>
        
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-card text-center" style={{ flex: 1 }}>
            <h2>Total Points</h2>
            <p aria-live="polite" style={{ fontSize: '3rem', margin: '0', color: 'var(--color-accent)' }}>
              ⭐ {points}
            </p>
            <p>🔥 Streak: {streak} days</p>
          </div>
          
          {challengeState.isCompleted && pointsEarnedToday > 0 && (
            <div className="glass-card" aria-live="polite" style={{ border: '2px solid var(--color-success)', backgroundColor: '#e8f5e9' }}>
              <h3 style={{ color: 'var(--color-success)', margin: '0 0 0.5rem 0' }}>Awesome Work! 🎉</h3>
              <p style={{ margin: '0 0 0.5rem 0' }}>
                You earned <strong>{pointsEarnedToday} points</strong> (Streak Multiplier applied!).
              </p>
              <p style={{ margin: 0, fontWeight: 'bold' }}>
                🌍 You successfully reduced your footprint by {challengeState.challenge.co2Reduction} kg CO₂!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Challenges;
