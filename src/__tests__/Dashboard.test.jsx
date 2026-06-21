
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import Dashboard from '../pages/Dashboard';

describe('Dashboard Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
      if (key === 'totalCO2') return '45.5';
      if (key === 'streak') return '5';
      if (key === 'totalPoints') return '150';
      return null;
    });
  });

  it('renders overview, points, and streak', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    expect(screen.getByText(/Dashboard Overview/i)).toBeInTheDocument();
    expect(screen.getByText(/Points: 150/i)).toBeInTheDocument();
    expect(screen.getByText(/Streak: 5 days/i)).toBeInTheDocument();
  });

  it('renders contextual visuals based on footprint', () => {
    render(
      <BrowserRouter>
        <Dashboard />
      </BrowserRouter>
    );
    expect(screen.getByText(/45.5 kg CO₂/i)).toBeInTheDocument();
    expect(screen.getByText(/Understand/i)).toBeInTheDocument();
  });
});
