import { useState, useCallback } from 'react';
import Card from '../components/Card';
import FormInput from '../components/FormInput';
import ContextualVisual from '../components/ContextualVisual';
import { calculateEmissions } from '../utils/calculator';
import { sanitizeNumericInput, sanitizeString } from '../utils/security';

const Tracker = () => {
  const [inputs, setInputs] = useState(() => {
    const stored = localStorage.getItem('trackerInputs');
    if (stored) {
      try { return JSON.parse(stored); } catch { /* ignore */ }
    }
    return {
      transportMode: 'car',
      distance: '',
      diet: 'average',
      electricity: '',
      shopping: ''
    };
  });
  
  const [currentCO2, setCurrentCO2] = useState(() => {
    const stored = localStorage.getItem('totalCO2');
    return stored ? Number(stored) : 0;
  });

  const [previousCO2, setPreviousCO2] = useState(() => {
    const storedPrevious = localStorage.getItem('previousTotalCO2');
    return storedPrevious ? Number(storedPrevious) : null;
  });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    
    setInputs(prev => {
      const newInputs = { ...prev, [name]: sanitizeString(value) };
      localStorage.setItem('trackerInputs', JSON.stringify(newInputs));
      
      const calcInputs = {
        transportMode: newInputs.transportMode,
        distance: sanitizeNumericInput(newInputs.distance),
        diet: newInputs.diet,
        electricity: sanitizeNumericInput(newInputs.electricity),
        shopping: sanitizeNumericInput(newInputs.shopping),
      };
      
      const newCO2 = calculateEmissions(calcInputs);
      setCurrentCO2(newCO2);
      localStorage.setItem('totalCO2', newCO2.toString());
      
      return newInputs;
    });
  }, []);

  const saveAnalysis = useCallback(() => {
    localStorage.setItem('previousTotalCO2', currentCO2.toString());
    setPreviousCO2(currentCO2);
    alert('Analysis saved! This will be your baseline for comparison next time.');
  }, [currentCO2]);

  return (
    <div>
      <h1>Spend-Based Tracking</h1>
      <p>Log your activities to calculate your carbon footprint accurately.</p>

      <div className="grid-2 mt-2">
        <Card>
          <h3>Activity Log</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <FormInput 
              label="Mode of Transport" 
              id="transportMode" 
              type="select"
              value={inputs.transportMode} 
              onChange={handleChange} 
              options={[
                { value: 'car', label: 'Car (Average)' },
                { value: 'bus', label: 'Bus / Public Transit' },
                { value: 'train', label: 'Train / Subway' },
                { value: 'flight', label: 'Airplane (Domestic)' }
              ]}
              helperText="Select your primary transport mode"
            />
            <FormInput 
              label="Travel Distance (km)" 
              id="distance" 
              value={inputs.distance} 
              onChange={handleChange} 
              helperText="Distance traveled using the mode above"
            />
            <FormInput 
              label="Diet Type" 
              id="diet" 
              type="select"
              value={inputs.diet} 
              onChange={handleChange} 
              options={[
                { value: 'vegan', label: 'Vegan (Plant-based only)' },
                { value: 'vegetarian', label: 'Vegetarian (No meat)' },
                { value: 'average', label: 'Average (Some meat)' },
                { value: 'meat_heavy', label: 'Meat-Heavy (Daily meat)' }
              ]}
              helperText="Select your dietary habits"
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
          <button className="btn mt-1" onClick={saveAnalysis} style={{ width: '100%' }}>
            Save Analysis for Comparison
          </button>
        </Card>

        <div>
          <ContextualVisual kgCO2={currentCO2} previousKgCO2={previousCO2} />
        </div>
      </div>
    </div>
  );
};

export default Tracker;
