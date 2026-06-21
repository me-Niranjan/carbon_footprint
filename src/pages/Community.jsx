import { useState } from 'react';
import Card from '../components/Card';

const mockLeaderboard = [
  { id: 1, name: 'EcoWarrior99', points: 3450, streak: 45 },
  { id: 2, name: 'GreenLife', points: 2800, streak: 32 },
  { id: 3, name: 'NatureLover', points: 1950, streak: 28 },
  { id: 4, name: 'PlanetSaver', points: 900, streak: 15 },
  { id: 5, name: 'You (Local)', points: 0, streak: 0 },
];

const Community = () => {
  const [leaderboard] = useState(() => {
    const localStreak = Number(localStorage.getItem('streak') || 0);
    const localPoints = Number(localStorage.getItem('totalPoints') || 0);
    
    return mockLeaderboard.map(user => {
      if (user.id === 5) {
        return { ...user, streak: localStreak, points: localPoints };
      }
      return user;
    }).sort((a, b) => b.points - a.points);
  });

  return (
    <div>
      <h1>Community Leaderboard</h1>
      <p>See how you stack up against other eco-warriors based on total points.</p>
      
      <Card className="mt-2">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-secondary)' }}>
                <th style={{ padding: '1rem 0' }}>Rank</th>
                <th style={{ padding: '1rem 0' }}>User</th>
                <th style={{ padding: '1rem 0' }}>Points ⭐</th>
                <th style={{ padding: '1rem 0' }}>Streak 🔥</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user, idx) => (
                <tr key={user.id} style={{ borderBottom: '1px solid #c8e6c9', fontWeight: user.id === 5 ? 'bold' : 'normal' }}>
                  <td style={{ padding: '1rem 0' }}>#{idx + 1}</td>
                  <td style={{ padding: '1rem 0' }}>{user.name}</td>
                  <td style={{ padding: '1rem 0' }}>{user.points}</td>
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
