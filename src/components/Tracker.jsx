import React, { useState, useEffect } from 'react';
import { 
  Car, 
  Zap, 
  Utensils, 
  Trash2, 
  Plus, 
  Calculator, 
  Info,
  CheckCircle2
} from 'lucide-react';
import { EMISSION_FACTORS, calculateEmissions } from '../utils/carbonModel';
const Tracker = ({ onAddLog }) => {
  const [activeTab, setActiveTab] = useState('transportation');
  const [successMsg, setSuccessMsg] = useState('');
  
  // Form States
  const [transportType, setTransportType] = useState('car_petrol');
  const [transportValue, setTransportValue] = useState(10);
  
  const [energyType, setEnergyType] = useState('electricity');
  const [energyValue, setEnergyValue] = useState(15);
  
  const [foodType, setFoodType] = useState('medium_meat');
  const [foodValue, setFoodValue] = useState(1);
  
  const [wasteType, setWasteType] = useState('general');
  const [wasteValue, setWasteValue] = useState(5);
  const [currentPreview, setCurrentPreview] = useState(0);
  // Labels helper
  const getSubtypeLabel = (cat, key) => {
    const labels = {
      transportation: {
        car_petrol: 'Petrol Car',
        car_diesel: 'Diesel Car',
        car_hybrid: 'Hybrid Car',
        car_electric: 'Electric Car',
        bus: 'Bus',
        train: 'Train',
        flight: 'Flight',
        motorbike: 'Motorbike',
        bicycle: 'Bicycle/Walk'
      },
      energy: {
        electricity: 'Electricity (Grid)',
        gas: 'Natural Gas',
        oil: 'Heating Oil',
        coal: 'Coal',
        solar: 'Solar Energy',
        wind: 'Wind Energy'
      },
      food: {
        vegan: 'Vegan Day',
        vegetarian: 'Vegetarian Day',
        poultry_fish: 'Poultry / Fish Day',
        medium_meat: 'Medium Meat Eater Day',
        heavy_meat: 'Heavy Meat Eater Day'
      },
      waste: {
        general: 'Landfill / General Waste',
        recycle: 'Recycled Waste',
        compost: 'Composted Organics'
      }
    };
    return labels[cat]?.[key] || key;
  };
  // Units helper
  const getUnit = (cat) => {
    switch (cat) {
      case 'transportation': return 'km';
      case 'energy': return 'kWh';
      case 'food': return 'day(s)';
      case 'waste': return 'kg';
      default: return '';
    }
  };
  // Preview emissions dynamically
  useEffect(() => {
    let emissions = 0;
    if (activeTab === 'transportation') {
      emissions = calculateEmissions('transportation', transportType, transportValue);
    } else if (activeTab === 'energy') {
      emissions = calculateEmissions('energy', energyType, energyValue);
    } else if (activeTab === 'food') {
      emissions = calculateEmissions('food', foodType, foodValue);
    } else if (activeTab === 'waste') {
      emissions = calculateEmissions('waste', wasteType, wasteValue);
    }
    setCurrentPreview(emissions);
  }, [activeTab, transportType, transportValue, energyType, energyValue, foodType, foodValue, wasteType, wasteValue]);
  // Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    let type = '';
    let value = 0;
    
    if (activeTab === 'transportation') {
      type = transportType;
      value = parseFloat(transportValue);
    } else if (activeTab === 'energy') {
      type = energyType;
      value = parseFloat(energyValue);
    } else if (activeTab === 'food') {
      type = foodType;
      value = parseFloat(foodValue);
    } else if (activeTab === 'waste') {
      type = wasteType;
      value = parseFloat(wasteValue);
    }
    const emissions = calculateEmissions(activeTab, type, value);
    
    const newLog = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      category: activeTab,
      type,
      typeName: getSubtypeLabel(activeTab, type),
      value,
      unit: getUnit(activeTab),
      emissions
    };
    onAddLog(newLog);
    
    // Show success toast
    setSuccessMsg(`Successfully logged ${emissions.toFixed(1)} kg CO₂e!`);
    setTimeout(() => setSuccessMsg(''), 3000);
    // Reset simple values
    if (activeTab === 'transportation') setTransportValue(10);
    else if (activeTab === 'energy') setEnergyValue(15);
    else if (activeTab === 'waste') setWasteValue(5);
  };
  // Navigation Items
  const navItems = [
    { id: 'transportation', icon: Car, label: 'Transport' },
    { id: 'energy', icon: Zap, label: 'Energy' },
    { id: 'food', icon: Utensils, label: 'Food' },
    { id: 'waste', icon: Trash2, label: 'Waste' }
  ];
  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
      
      {/* Selection Sidebar (Tab buttons) */}
      <div className="glass-panel" style={{ gridColumn: 'span 4', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', height: 'fit-content' }}>
        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Select Activity</h3>
        
        {navItems.map(item => {
          const IconComp = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                width: '100%',
                padding: '1rem',
                background: isActive ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
                border: '1px solid',
                borderColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                borderRadius: 'var(--border-radius-sm)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: isActive ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.02)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isActive ? 'var(--primary)' : 'inherit'
              }}>
                <IconComp size={16} />
              </div>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
      {/* Input Form Panel */}
      <div className="glass-panel" style={{ gridColumn: 'span 8', padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}>
        
        {/* Success toast overlay */}
        {successMsg && (
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(16, 185, 129, 0.95)',
            color: '#070a13',
            fontWeight: 700,
            padding: '0.75rem 1.5rem',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
            zIndex: 10,
            fontSize: '0.9rem',
            animation: 'fadeIn 0.2s ease-out'
          }}>
            <CheckCircle2 size={18} />
            {successMsg}
          </div>
        )}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
              Log <span className="gradient-text" style={{ textTransform: 'capitalize' }}>{activeTab}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Enter your activities below. Standard average carbon footprint weights will be computed dynamically.
            </p>
          </div>
          {/* Form Content Depending on active category */}
          {activeTab === 'transportation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Transport Mode</label>
                <select 
                  value={transportType} 
                  onChange={(e) => setTransportType(e.target.value)}
                >
                  {Object.keys(EMISSION_FACTORS.transportation).map(k => (
                    <option key={k} value={k}>{getSubtypeLabel('transportation', k)}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Distance Traveled</label>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>{transportValue} km</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="500" 
                  value={transportValue} 
                  onChange={(e) => setTransportValue(e.target.value)}
                  style={{
                    accentColor: 'var(--primary)',
                    cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>1 km</span>
                  <span>100 km</span>
                  <span>250 km</span>
                  <span>500 km</span>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'energy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Energy Resource</label>
                <select 
                  value={energyType} 
                  onChange={(e) => setEnergyType(e.target.value)}
                >
                  {Object.keys(EMISSION_FACTORS.energy).map(k => (
                    <option key={k} value={k}>{getSubtypeLabel('energy', k)}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Electricity / Fuel Usage</label>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>{energyValue} kWh</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={energyValue} 
                  onChange={(e) => setEnergyValue(e.target.value)}
                  style={{
                    accentColor: 'var(--primary)',
                    cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>1 kWh</span>
                  <span>25 kWh</span>
                  <span>50 kWh</span>
                  <span>100 kWh</span>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'food' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Diet Profile</label>
                <select 
                  value={foodType} 
                  onChange={(e) => setFoodType(e.target.value)}
                >
                  {Object.keys(EMISSION_FACTORS.food).map(k => (
                    <option key={k} value={k}>{getSubtypeLabel('food', k)}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Timeframe / Serving</label>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>{foodValue} Day(s)</span>
                </div>
                <input 
                  type="number" 
                  min="1" 
                  max="30" 
                  value={foodValue} 
                  onChange={(e) => setFoodValue(Math.max(1, parseInt(e.target.value) || 1))}
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: 'var(--border-radius-sm)',
                    padding: '0.75rem 1rem',
                    color: 'var(--text-primary)',
                    fontSize: '1rem'
                  }}
                />
              </div>
            </div>
          )}
          {activeTab === 'waste' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Waste Category</label>
                <select 
                  value={wasteType} 
                  onChange={(e) => setWasteType(e.target.value)}
                >
                  {Object.keys(EMISSION_FACTORS.waste).map(k => (
                    <option key={k} value={k}>{getSubtypeLabel('waste', k)}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Weight / Quantity</label>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--primary)' }}>{wasteValue} kg</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={wasteValue} 
                  onChange={(e) => setWasteValue(e.target.value)}
                  style={{
                    accentColor: 'var(--primary)',
                    cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>1 kg</span>
                  <span>15 kg</span>
                  <span>30 kg</span>
                  <span>50 kg</span>
                </div>
              </div>
            </div>
          )}
          {/* Action Row & Live Calculator Preview */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            borderTop: '1px solid var(--border-glass)', 
            paddingTop: '2rem',
            marginTop: '1rem',
            gap: '2rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                background: 'rgba(6, 182, 212, 0.1)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--secondary)'
              }}>
                <Calculator size={20} />
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Estimated Impact</span>
                <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  +{currentPreview.toFixed(2)} <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>kg CO₂e</span>
                </span>
              </div>
            </div>
            <button type="submit" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Plus size={18} />
              Add Activity
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
};
export default Tracker;
