import React, { useState, useEffect } from 'react';
import Card from '../components/Card';

const mockLeaderboard = [
  { id: 1, name: 'EcoWarrior99', streak: 45, savedCO2: 120 },
  { id: 2, name: 'GreenLife', streak: 32, savedCO2: 95 },
  { id: 3, name: 'NatureLover', streak: 28, savedCO2: 80 },
  { id: 4, name: 'PlanetSaver', streak: 15, savedCO2: 40 },
  { id: 5, name: 'You (Local)', streak: 0, savedCO2: 0 },
];

const Community = () => {
  const [leaderboard, setLeaderboard] = useState(mockLeaderboard);

  useEffect(() => {
    const localStreak = Number(localStorage.getItem('streak') || 0);
    const localCO2 = Number(localStorage.getItem('totalCO2') || 0);
    
    // Sort and update the "You" row
    const updated = mockLeaderboard.map(user => {
      if (user.id === 5) {
        return { ...user, streak: localStreak, savedCO2: Math.round(localCO2 * 0.1) }; // Arbitrary saved logic for mock
      }
      return user;
    }).sort((a, b) => b.streak - a.streak);
    
    setLeaderboard(updated);
  }, []);

  return (
    <div>
      <h1>Community Leaderboard</h1>
      <p>See how you stack up against other eco-warriors based on streak points.</p>
      
      <Card className="mt-2">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-secondary)' }}>
                <th style={{ padding: '1rem 0' }}>Rank</th>
                <th style={{ padding: '1rem 0' }}>User</th>
                <th style={{ padding: '1rem 0' }}>Streak 🔥</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user, idx) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #c8e6c9', fontWeight: user.id === 5 ? 'bold' : 'normal' }}>
                  <td style={{ padding: '1rem 0' }}>#{idx + 1}</td>
                  <td style={{ padding: '1rem 0' }}>{user.name}</td>
                  <td style={{ padding: '1rem 0' }}>{user.streak} days</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Community;
