import React, { useState, useEffect } from 'react';
import ChallengeCard from '../components/ChallengeCard';
import { getDailyChallenge, calculateStreak } from '../utils/challenges';

const Challenges = () => {
  const [challenge, setChallenge] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem('challengeDate');
    const storedChallenge = localStorage.getItem('currentChallenge');
    const storedCompleted = localStorage.getItem('challengeCompleted') === 'true';
    const storedStreak = Number(localStorage.getItem('streak') || 0);

    setStreak(storedStreak);

    if (storedDate === today && storedChallenge) {
      setChallenge(storedChallenge);
      setIsCompleted(storedCompleted);
    } else {
      // New day, new challenge
      const newChallenge = getDailyChallenge(storedChallenge);
      setChallenge(newChallenge);
      setIsCompleted(false);
      localStorage.setItem('challengeDate', today);
      localStorage.setItem('currentChallenge', newChallenge);
      localStorage.setItem('challengeCompleted', 'false');
      
      // If they missed yesterday, reset streak (simplified logic for prototype)
      if (storedDate !== new Date(Date.now() - 86400000).toDateString() && storedDate !== today) {
        setStreak(0);
        localStorage.setItem('streak', '0');
      }
    }
  }, []);

  const handleComplete = () => {
    setIsCompleted(true);
    localStorage.setItem('challengeCompleted', 'true');
    const newStreak = calculateStreak(true, streak);
    setStreak(newStreak);
    localStorage.setItem('streak', newStreak.toString());
  };

  return (
    <div>
      <h1>Daily Challenges</h1>
      <p>Complete bite-sized tasks to build habits and earn streak points!</p>
      
      <div className="flex" style={{ gap: '2rem', marginTop: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px' }}>
          <ChallengeCard 
            challenge={challenge} 
            isCompleted={isCompleted} 
            onComplete={handleComplete} 
          />
        </div>
        
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="glass-card text-center" style={{ flex: 1 }}>
            <h2>Current Streak</h2>
            <p style={{ fontSize: '3rem', margin: '0' }}>🔥 {streak}</p>
            <p style={{ color: 'var(--color-text-light)' }}>Days in a row</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Challenges;
