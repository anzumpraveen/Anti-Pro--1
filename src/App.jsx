import { useState } from 'react';
import './App.css';

const App = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState(null);

  const calculateBMI = () => {
    if (!height || !weight) return;

    const hM = height / 100;
    const bmiValue = (weight / (hM * hM)).toFixed(1);
    const bmi = parseFloat(bmiValue);
    
    let category = '';
    let color = ''; // HSL Hue
    let diet = [];

    // Ideal weight range calculation (18.5 - 24.9 BMI)
    const minIdeal = (18.5 * hM * hM).toFixed(1);
    const maxIdeal = (24.9 * hM * hM).toFixed(1);

    if (bmi < 18.5) {
      category = 'Underweight';
      color = '200, 80%, 60%'; // Blue
      diet = [
        "Focus on calorie surplus: Aim for 300–500 extra calories daily.",
        "Eat more frequently: 5–6 smaller meals per day.",
        "Prioritize nutrient-dense foods: Nuts, seeds, avatars, lean meats, and complex carbs.",
        "Add strength training to build muscle mass rather than just fat."
      ];
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = 'Normal Weight';
      color = '154, 54%, 52%'; // Green
      diet = [
        "Maintain a balanced diet rich in whole grains, fruits, and vegs.",
        "Keep protein intake consistent for muscle maintenance.",
        "Hydrate well: Aim for at least 8 glasses of water daily.",
        "Limit processed sugars and saturated fats to optional treats."
      ];
    } else if (bmi >= 25 && bmi < 29.9) {
      category = 'Overweight';
      color = '35, 90%, 60%'; // Orange
      diet = [
        "Create a slight caloric deficit (300-500 kcal less).",
        "Increase fiber intake: Vegetables, legumes, and whole grains to feel full.",
        "Reduce refined carbs: White bread, pasta, and sugary drinks.",
        "Incorporate regular cardio: Brisk walking, running, or cycling."
      ];
    } else {
      category = 'Obese';
      color = '0, 80%, 60%'; // Red
      diet = [
        "Focus on whole, unprocessed foods to naturally reduce calorie density.",
        "Prioritize protein and vegetables at every meal.",
        "Avoid liquid calories: Juices, sodas, and alcohol.",
        "Consult a healthcare provider for a personalized plan."
      ];
    }

    setResult({
      bmi: bmiValue,
      category,
      color,
      diet,
      idealRange: `${minIdeal}kg - ${maxIdeal}kg`
    });
  };

  const handleReset = () => {
    setHeight('');
    setWeight('');
    setResult(null);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="title">NutriLife</h1>
        <p className="subtitle">Smart BMI & Diet Planner</p>
      </header>

      <div className="input-group">
        <label className="label">Height</label>
        <div className="input-wrapper">
          <input
            type="number"
            className="input-field"
            placeholder="0"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <span className="unit">cm</span>
        </div>
      </div>

      <div className="input-group">
        <label className="label">Weight</label>
        <div className="input-wrapper">
          <input
            type="number"
            className="input-field"
            placeholder="0"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <span className="unit">kg</span>
        </div>
      </div>

      <button className="btn-calculate" onClick={calculateBMI}>
        Calculate Check
      </button>

      {result && (
        <div className="result-card" style={{ '--score-color': result.color }}>
          <div className="bmi-value">{result.bmi}</div>
          <div className="bmi-category">{result.category}</div>
          
          <div className="ratio-info">
            Ideal Weight for {height}cm:<br />
            <strong>{result.idealRange}</strong>
          </div>

          <div className="diet-section">
            <h3 className="diet-title">
              Nutritional Advice
            </h3>
            <ul className="diet-list">
              {result.diet.map((tip, index) => (
                <li key={index} className="diet-item">{tip}</li>
              ))}
            </ul>
          </div>
          
          <button 
            style={{
              background:'transparent', 
              border:'1px solid hsla(0,0%,100%,0.2)', 
              color:'white',
              marginTop:'1.5rem',
              padding:'0.5rem 1rem',
              fontSize:'0.9rem',
              cursor:'pointer',
              borderRadius:'var(--radius-sm)'
            }}
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
