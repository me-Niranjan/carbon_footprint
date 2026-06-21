
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import Challenges from '../pages/Challenges';

describe('Challenges Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Storage.prototype, 'setItem');
    
    // Seed initial state
    localStorage.setItem('totalPoints', '100');
    localStorage.setItem('streak', '5');
  });

  it('renders a challenge and points correctly', () => {
    render(<Challenges />);
    expect(screen.getByText(/Total Points/i)).toBeInTheDocument();
    expect(screen.getByText(/100/i)).toBeInTheDocument();
    expect(screen.getByText(/Streak: 5 days/i)).toBeInTheDocument();
    
    const completeButton = screen.getByRole('button', { name: /Mark as Complete/i });
    expect(completeButton).toBeInTheDocument();
  });

  it('updates points and shows success message on completion', () => {
    render(<Challenges />);
    const completeButton = screen.getByRole('button', { name: /Mark as Complete/i });
    fireEvent.click(completeButton);
    
    expect(screen.getByText(/Awesome Work!/i)).toBeInTheDocument();
    expect(localStorage.setItem).toHaveBeenCalledWith('challengeCompleted', 'true');
  });
});
