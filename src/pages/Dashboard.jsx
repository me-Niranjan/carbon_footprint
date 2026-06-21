import React, { useEffect, useState } from 'react';
import ContextualVisual from '../components/ContextualVisual';
import Card from '../components/Card';
import { NavLink } from 'react-router-dom';

const Dashboard = () => {
  const [totalCO2, setTotalCO2] = useState(0);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    // In a real app, this would fetch from an API
    const storedEmissions = localStorage.getItem('totalCO2');
    const storedStreak = localStorage.getItem('streak');
    
    if (storedEmissions) setTotalCO2(Number(storedEmissions));
    if (storedStreak) setStreak(Number(storedStreak));
  }, []);

  return (
    <div>
      <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Your Dashboard</h1>
        <div className="badge">
          🔥 Streak: {streak} days
        </div>
      </div>
      
      <p style={{ fontSize: '1.1rem', color: 'var(--color-text-light)' }}>
        Welcome back! Let's translate your footprint into something tangible.
      </p>

      {totalCO2 === 0 ? (
        <Card className="text-center mt-2">
          <h3>No Data Yet</h3>
          <p>Start tracking your daily activities to see your footprint.</p>
          <NavLink to="/tracker" className="btn mt-1">Go to Tracker</NavLink>
        </Card>
      ) : (
        <ContextualVisual kgCO2={totalCO2} />
      )}
    </div>
  );
};

export default Dashboard;
