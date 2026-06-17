import React, { useState } from 'react';
import { 
  Car, 
  Zap, 
  Utensils, 
  Trash2, 
  Trash, 
  Award, 
  Calendar,
  Layers,
  Sparkles,
  TrendingDown
} from 'lucide-react';
const History = ({ logs, onDeleteLog }) => {
  const [filterCategory, setFilterCategory] = useState('all');
  // Helpers
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'transportation': return Car;
      case 'energy': return Zap;
      case 'food': return Utensils;
      case 'waste': return Trash2;
      case 'challenge': return Award;
      default: return Sparkles;
    }
  };
  const getCategoryColor = (category) => {
    switch (category) {
      case 'transportation': return 'var(--transport-color)';
      case 'energy': return 'var(--energy-color)';
      case 'food': return 'var(--food-color)';
      case 'waste': return 'var(--waste-color)';
      case 'challenge': return 'var(--primary)';
      default: return 'var(--text-secondary)';
    }
  };
  // Filter logs
  const filteredLogs = logs.filter(log => {
    if (filterCategory === 'all') return true;
    return log.category === filterCategory;
  });
  // Calculation summaries
  const lifetimeTotal = logs.reduce((sum, log) => sum + (log.emissions || 0), 0);
  const reductionsTotal = Math.abs(
    logs.filter(log => log.category === 'challenge').reduce((sum, log) => sum + (log.emissions || 0), 0)
  );
  // Group log dates
  const formatDate = (dateStr) => {
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
  };
  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
      
      {/* Metrics Summary Row */}
      <div className="glass-panel" style={{ gridColumn: 'span 12', padding: '1.5rem', display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Lifetime Emissions</span>
          <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {lifetimeTotal.toFixed(1)} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-secondary)' }}>kg CO₂e</span>
          </span>
        </div>
        <div style={{ width: '1px', height: '40px', background: 'var(--border-glass)' }} />
        
        <div style={{ textAlign: 'center' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Activities Logged</span>
          <span style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            {logs.filter(l => l.category !== 'challenge').length}
          </span>
        </div>
        <div style={{ width: '1px', height: '40px', background: 'var(--border-glass)' }} />
        <div style={{ textAlign: 'center' }}>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Carbon Saved</span>
          <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
            -{reductionsTotal.toFixed(1)} <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--primary)' }}>kg CO₂e</span>
          </span>
        </div>
      </div>
      {/* Main List */}
      <div className="glass-panel" style={{ gridColumn: 'span 12', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem' }}>Activity History</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>A complete record of your logged activities and reductions.</p>
          </div>
          {/* Inline Filter Buttons */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {['all', 'transportation', 'energy', 'food', 'waste', 'challenge'].map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                style={{
                  background: filterCategory === cat ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                  border: '1px solid',
                  borderColor: filterCategory === cat ? 'rgba(255, 255, 255, 0.15)' : 'transparent',
                  color: filterCategory === cat ? 'var(--text-primary)' : 'var(--text-secondary)',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.8rem',
                  fontWeight: filterCategory === cat ? 600 : 500,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  textTransform: 'capitalize',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => {
                  if (filterCategory !== cat) e.currentTarget.style.color = 'var(--text-primary)';
                }}
                onMouseLeave={(e) => {
                  if (filterCategory !== cat) e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                {cat === 'all' ? 'All' : cat === 'challenge' ? 'Savings' : cat}
              </button>
            ))}
          </div>
        </div>
        {/* Timeline List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '450px', overflowY: 'auto', paddingRight: '4px' }}>
          {filteredLogs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              <p>No activity logs found for this category.</p>
            </div>
          ) : (
            filteredLogs.slice().reverse().map(log => {
              const CatIcon = getCategoryIcon(log.category);
              const color = getCategoryColor(log.category);
              const isChallenge = log.category === 'challenge';
              
              return (
                <div 
                  key={log.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    padding: '1rem 1.5rem',
                    borderLeft: `4px solid ${color}`
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      width: '38px', 
                      height: '38px', 
                      borderRadius: '8px', 
                      background: 'rgba(255, 255, 255, 0.02)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color
                    }}>
                      <CatIcon size={18} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>{log.typeName}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '2px' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} /> {formatDate(log.date)}
                        </span>
                        {!isChallenge && (
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            Value: {log.value} {log.unit}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <span style={{ 
                      fontSize: '1.05rem', 
                      fontWeight: 700, 
                      color: isChallenge ? 'var(--primary)' : 'var(--text-primary)' 
                    }}>
                      {isChallenge ? '-' : '+'}{Math.abs(log.emissions).toFixed(1)} kg CO₂e
                    </span>
                    
                    <button 
                      onClick={() => onDeleteLog(log.id)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'var(--transition-smooth)',
                        padding: '4px'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
                      onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
export default History;
