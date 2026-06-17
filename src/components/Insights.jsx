import React from 'react';
import { 
  Award, 
  Lightbulb, 
  HelpCircle, 
  Settings, 
  Car, 
  Zap, 
  Utensils, 
  Trash2, 
  Globe, 
  Check, 
  ArrowRight,
  TrendingDown
} from 'lucide-react';
import { REDUCTION_CHALLENGES, REGIONAL_AVERAGES } from '../utils/carbonModel';
const Insights = ({ 
  activeChallenges, 
  toggleChallenge, 
  dailyBudget, 
  setDailyBudget, 
  region, 
  setRegion 
}) => {
  
  // Icon mapper helper
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'transportation': return Car;
      case 'energy': return Zap;
      case 'food': return Utensils;
      case 'waste': return Trash2;
      default: return Lightbulb;
    }
  };
  const getCategoryColor = (category) => {
    switch (category) {
      case 'transportation': return 'var(--transport-color)';
      case 'energy': return 'var(--energy-color)';
      case 'food': return 'var(--food-color)';
      case 'waste': return 'var(--waste-color)';
      default: return 'var(--primary)';
    }
  };
  const handleRegionChange = (e) => {
    const selectedRegion = e.target.value;
    setRegion(selectedRegion);
    // Automatically adjust budget suggestions based on region average target (e.g. let's target 70% of average)
    const regionalAvg = REGIONAL_AVERAGES[selectedRegion].daily;
    const targetBudget = Math.round(regionalAvg * 0.75); // ambitious target of 75%
    setDailyBudget(targetBudget);
  };
  // Educational carbon advice
  const tips = [
    {
      title: 'Upgrade to LEDs',
      desc: 'Replacing standard lightbulbs with LEDs uses up to 85% less energy and lasts 25 times longer.',
      category: 'energy'
    },
    {
      title: 'Maintain tire inflation',
      desc: 'Keep tires inflated to the recommended pressure to improve gas mileage by up to 3%.',
      category: 'transportation'
    },
    {
      title: 'Reduce food waste',
      desc: 'Food rotting in landfills creates methane, a greenhouse gas 28x more potent than CO2.',
      category: 'waste'
    },
    {
      title: 'Opt for poultry or beans',
      desc: 'Production of beef creates 5-8x more emissions than chicken, and 20x more than beans.',
      category: 'food'
    }
  ];
  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
      
      {/* Settings & Configuration */}
      <div className="glass-panel" style={{ gridColumn: 'span 4', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'fit-content' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.1rem', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.75rem' }}>
          <Settings size={18} className="gradient-text" />
          Eco Settings
        </h3>
        
        {/* Region selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Your Region / Baseline</label>
          <select value={region} onChange={handleRegionChange}>
            <option value="global">Global Average</option>
            <option value="us">United States / Canada</option>
            <option value="europe">Europe</option>
            <option value="india">India</option>
          </select>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Region baseline daily average is {REGIONAL_AVERAGES[region].daily} kg CO₂e.
          </span>
        </div>
        {/* Daily Target Slider */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Daily Budget Target</label>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>{dailyBudget} kg</span>
          </div>
          <input 
            type="range" 
            min="2" 
            max="60" 
            value={dailyBudget} 
            onChange={(e) => setDailyBudget(parseInt(e.target.value))}
            style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>2 kg (Extreme)</span>
            <span>60 kg</span>
          </div>
        </div>
        <div className="glass-card" style={{ padding: '1rem', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <Globe size={18} style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            According to the Paris Climate Agreement, to limit warming to 1.5°C, the global average footprint needs to fall to under <b>6.0 kg</b> per day by 2030.
          </p>
        </div>
      </div>
      {/* Challenges & Action Tips */}
      <div style={{ gridColumn: 'span 8', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Reduction Challenges */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
            <Award size={22} style={{ color: 'var(--accent)' }} />
            Active & Available Challenges
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {REDUCTION_CHALLENGES.map(challenge => {
              const isActive = activeChallenges.some(c => c.id === challenge.id);
              const CatIcon = getCategoryIcon(challenge.category);
              const color = getCategoryColor(challenge.category);
              return (
                <div 
                  key={challenge.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    gap: '1rem',
                    borderLeft: `4px solid ${color}`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '8px', 
                      background: 'rgba(255, 255, 255, 0.02)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color
                    }}>
                      <CatIcon size={20} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{challenge.title}</h4>
                        <span style={{ 
                          fontSize: '0.7rem', 
                          padding: '2px 8px', 
                          borderRadius: '10px', 
                          background: challenge.difficulty === 'Easy' ? 'rgba(16,185,129,0.1)' : challenge.difficulty === 'Medium' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                          color: challenge.difficulty === 'Easy' ? 'var(--primary)' : challenge.difficulty === 'Medium' ? 'var(--accent)' : '#ef4444',
                          fontWeight: 600
                        }}>
                          {challenge.difficulty}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                        {challenge.description}
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600, marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <TrendingDown size={14} /> Est. Reduction: {challenge.saving} kg CO₂e / day
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleChallenge(challenge)}
                    className={isActive ? 'btn-secondary' : 'btn-primary'}
                    style={{ 
                      padding: '0.5rem 1rem', 
                      fontSize: '0.85rem', 
                      whiteSpace: 'nowrap',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {isActive ? (
                      <>
                        <Check size={14} /> Active
                      </>
                    ) : (
                      'Activate'
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        {/* Education & Info */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', marginBottom: '1.25rem' }}>
            <Lightbulb size={22} style={{ color: 'var(--primary)' }} />
            Quick Tips for Daily Life
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.25rem' }}>
            {tips.map((tip, idx) => {
              const TipIcon = getCategoryIcon(tip.category);
              const color = getCategoryColor(tip.category);
              return (
                <div key={idx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color }}>
                    <TipIcon size={16} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {tip.category}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{tip.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Insights;
