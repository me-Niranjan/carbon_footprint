import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import FormInput from '../components/FormInput';
import ContextualVisual from '../components/ContextualVisual';
import { calculateEmissions } from '../utils/calculator';
import { sanitizeNumericInput } from '../utils/security';

const Tracker = () => {
  const [inputs, setInputs] = useState({
    travel: '',
    fuel: '',
    meat: '',
    electricity: '',
    shopping: ''
  });
  
  const [currentCO2, setCurrentCO2] = useState(0);

  useEffect(() => {
    // Restore from localStorage if exists
    const stored = localStorage.getItem('trackerInputs');
    if (stored) {
      const parsed = JSON.parse(stored);
      setInputs(parsed);
      setCurrentCO2(calculateEmissions(parsed));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeNumericInput(value);
    
    const newInputs = { ...inputs, [name]: value }; // Keep string in state for UX, calculate with sanitized
    setInputs(newInputs);
    
    // Save state
    localStorage.setItem('trackerInputs', JSON.stringify(newInputs));
    
    // Calculate emissions
    const calcInputs = {
      travel: sanitizeNumericInput(newInputs.travel),
      fuel: sanitizeNumericInput(newInputs.fuel),
      meat: sanitizeNumericInput(newInputs.meat),
      electricity: sanitizeNumericInput(newInputs.electricity),
      shopping: sanitizeNumericInput(newInputs.shopping),
    };
    
    const newCO2 = calculateEmissions(calcInputs);
    setCurrentCO2(newCO2);
    localStorage.setItem('totalCO2', newCO2.toString());
  };

  return (
    <div>
      <h1>Spend-Based Tracking</h1>
      <p>Log your activities to calculate your carbon footprint accurately.</p>

      <div className="grid-2">
        <Card>
          <h3>Activity Log</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <FormInput 
              label="Travel Distance (km)" 
              id="travel" 
              value={inputs.travel} 
              onChange={handleChange} 
              helperText="Average car travel distance"
            />
            <FormInput 
              label="Fuel Consumed (Liters)" 
              id="fuel" 
              value={inputs.fuel} 
              onChange={handleChange} 
              helperText="Petrol or Diesel"
            />
            <FormInput 
              label="Meat Intake (g)" 
              id="meat" 
              value={inputs.meat} 
              onChange={handleChange} 
              helperText="Average meat consumed today"
            />
            <FormInput 
              label="Electricity Used (kWh)" 
              id="electricity" 
              value={inputs.electricity} 
              onChange={handleChange} 
              helperText="Check your daily meter if possible"
            />
            <FormInput 
              label="Shopping Expense ($)" 
              id="shopping" 
              value={inputs.shopping} 
              onChange={handleChange} 
              helperText="General shopping items"
            />
          </form>
        </Card>

        <div>
          <ContextualVisual kgCO2={currentCO2} />
        </div>
      </div>
    </div>
  );
};

export default Tracker;
