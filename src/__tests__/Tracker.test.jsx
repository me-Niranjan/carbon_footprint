
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import Tracker from '../pages/Tracker';

describe('Tracker Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Storage.prototype, 'setItem');
  });

  it('renders form inputs correctly', () => {
    render(<Tracker />);
    expect(screen.getByLabelText(/Mode of Transport/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Travel Distance/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Diet Type/i)).toBeInTheDocument();
  });

  it('calculates CO2 and updates visualizer when input changes', () => {
    render(<Tracker />);
    
    const distanceInput = screen.getByLabelText(/Travel Distance/i);
    fireEvent.change(distanceInput, { target: { value: '100' } }); // 100 * 0.19 (car) = 19
    
    // Default diet is 'average' (5.6). 19 + 5.6 = 24.6
    expect(screen.getByText(/24.6 kg CO₂/i)).toBeInTheDocument();
    expect(localStorage.setItem).toHaveBeenCalledWith('totalCO2', '24.6');
  });
});
