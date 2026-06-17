import React from 'react';
import { 
  Globe, 
  Car, 
  Zap, 
  Utensils, 
  Trash2, 
  Award, 
  Check, 
  TrendingDown, 
  Calendar, 
  ArrowRight 
} from 'lucide-react';
const Dashboard = ({ logs, activeChallenges, completeChallenge, dailyBudget, regionalAverage }) => {
  // Calculations
  const today = new Date().toISOString().split('T')[0];
  
  const todayLogs = logs.filter(log => log.date === today);
  const totalEmissionsToday = todayLogs.reduce((sum, log) => {
    // challenges completed are stored with negative impact
    return sum + (log.emissions || 0);
  }, 0);
  // Safe division to avoid NaN
  const safePercent = (val, max) => {
    if (!max) return 0;
    return Math.min(Math.round((val / max) * 100), 100);
  };
  // Category totals for today
  const categories = {
    transportation: { total: 0, icon: Car, color: 'var(--transport-color)', label: 'Transport' },
    energy: { total: 0, icon: Zap, color: 'var(--energy-color)', label: 'Energy' },
    food: { total: 0, icon: Utensils, color: 'var(--food-color)', label: 'Food' },
    waste: { total: 0, icon: Trash2, color: 'var(--waste-color)', label: 'Waste' }
  };
  todayLogs.forEach(log => {
    if (categories[log.category] && log.emissions > 0) {
      categories[log.category].total += log.emissions;
    }
  });
  // Calculate reductions from completed challenges today
  const reductionsToday = todayLogs
    .filter(log => log.category === 'challenge')
    .reduce((sum, log) => sum + Math.abs(log.emissions), 0);
  // Budget details
  const currentTotal = Math.max(0, totalEmissionsToday);
  const percentOfBudget = safePercent(currentTotal, dailyBudget);
  const isOverBudget = currentTotal > dailyBudget;
  // Custom visual for gauge (stroke-dashoffset calculation)
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentOfBudget / 100) * circumference;
  // Last 7 days chart data calculation
  const getPastSevenDays = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateString = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
      
      const dayLogs = logs.filter(log => log.date === dateString);
      const dayTotal = dayLogs.reduce((sum, log) => sum + (log.emissions || 0), 0);
      data.push({
        date: dateString,
        dayName,
        total: Math.max(0, dayTotal)
      });
    }
    return data;
  };
  const chartData = getPastSevenDays();
  const maxChartVal = Math.max(...chartData.map(d => d.total), dailyBudget, 5);
  return (
    <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Overview Block */}
      <div className="dashboard-grid">
        
        {/* Main Carbon Gauge */}
        <div className="glass-panel" style={{ gridColumn: 'span 5', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <h3 style={{ alignSelf: 'flex-start', color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500, marginBottom: '1rem' }}>Today's Footprint</h3>
          
          <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="200" height="200" style={{ transform: 'rotate(-90deg)' }}>
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="transparent"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="14"
              />
              {/* Foreground circle */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="transparent"
                stroke={isOverBudget ? 'var(--accent)' : 'url(#ecoGradient)'}
                strokeWidth="14"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
              />
              <defs>
                <linearGradient id="ecoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            
            <div style={{ position: 'absolute', textAlign: 'center' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
                {currentTotal.toFixed(1)}
              </span>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                kg CO₂e
              </span>
            </div>
          </div>
          <div style={{ marginTop: '1.5rem', textAlign: 'center', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Daily Budget Target:</span>
              <span style={{ fontWeight: 600 }}>{dailyBudget} kg</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ 
                height: '100%', 
                width: `${percentOfBudget}%`, 
                background: isOverBudget ? 'var(--accent)' : 'linear-gradient(90deg, #10b981, #06b6d4)',
                borderRadius: '3px',
                transition: 'width 0.5s ease'
              }} />
            </div>
            {isOverBudget ? (
              <p style={{ color: 'var(--accent)', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 500 }}>
                ⚠️ You have exceeded your daily eco-budget!
              </p>
            ) : (
              <p style={{ color: 'var(--primary)', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 500 }}>
                🌿 Nice! You're currently inside your green budget.
              </p>
            )}
          </div>
        </div>
        {/* Categories Breakdown */}
        <div className="glass-panel" style={{ gridColumn: 'span 7', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem' }}>Emission Breakdown</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {Object.keys(categories).map(catKey => {
                const cat = categories[catKey];
                const catPercent = currentTotal > 0 ? safePercent(cat.total, currentTotal) : 0;
                const IconComponent = cat.icon;
                return (
                  <div key={catKey} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ 
                      width: '40px', 
                      height: '40px', 
                      borderRadius: '10px', 
                      background: `rgba(${catKey === 'transportation' ? '59,130,246' : catKey === 'energy' ? '234,179,8' : catKey === 'food' ? '16,185,129' : '236,72,153'}, 0.1)`, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: cat.color
                    }}>
                      <IconComponent size={20} />
                    </div>
                    
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontWeight: 600 }}>{cat.label}</span>
                        <span style={{ color: 'var(--text-secondary)' }}>
                          {cat.total.toFixed(1)} kg ({catPercent}%)
                        </span>
                      </div>
                      <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ 
                          height: '100%', 
                          width: `${catPercent}%`, 
                          backgroundColor: cat.color,
                          borderRadius: '3px',
                          transition: 'width 0.5s ease'
                        }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Quick Stat Bar */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid var(--border-glass)', paddingTop: '1.25rem' }}>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>SAVINGS TODAY</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
                -{reductionsToday.toFixed(1)} kg
              </span>
            </div>
            <div style={{ width: '1px', background: 'var(--border-glass)' }} />
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>REGIONAL AVG</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {regionalAverage} kg
              </span>
            </div>
            <div style={{ width: '1px', background: 'var(--border-glass)' }} />
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)' }}>VS WORLD AVG</span>
              <span style={{ 
                fontSize: '1.25rem', 
                fontWeight: 700, 
                color: currentTotal < 13.0 ? 'var(--primary)' : 'var(--accent)' 
              }}>
                {(13.0 - currentTotal) > 0 ? '+' : ''}{(13.0 - currentTotal).toFixed(1)} kg
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Weekly History Graph & Active Challenges */}
      <div className="dashboard-grid">
        
        {/* Weekly Trend Card */}
        <div className="glass-panel" style={{ gridColumn: 'span 7', padding: '2rem' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={18} />
            7-Day Emission History
          </h3>
          
          {/* Custom SVG Bar Chart */}
          <div style={{ height: '180px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 10px', position: 'relative' }}>
            {/* Horizontal budget line */}
            <div style={{ 
              position: 'absolute', 
              left: 0, 
              right: 0, 
              bottom: `${(dailyBudget / maxChartVal) * 100}%`, 
              borderTop: '1px dashed rgba(245, 158, 11, 0.4)',
              zIndex: 1
            }}>
              <span style={{ position: 'absolute', right: 0, top: '-18px', fontSize: '0.7rem', color: 'var(--accent)', fontWeight: 500 }}>
                Budget ({dailyBudget}kg)
              </span>
            </div>
            {chartData.map((day, idx) => {
              const barHeightPercent = (day.total / maxChartVal) * 100;
              const isOver = day.total > dailyBudget;
              return (
                <div key={idx} style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  width: `${80 / chartData.length}%`, 
                  zIndex: 2,
                  height: '100%',
                  justifyContent: 'flex-end'
                }}>
                  {/* Bar tooltip */}
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: isOver ? 'var(--accent)' : 'var(--text-primary)', marginBottom: '4px' }}>
                    {day.total.toFixed(0)}
                  </span>
                  
                  {/* Actual bar */}
                  <div style={{ 
                    width: '100%', 
                    height: `${Math.max(barHeightPercent, 4)}%`, 
                    background: isOver 
                      ? 'linear-gradient(180deg, #f59e0b 0%, rgba(245, 158, 11, 0.3) 100%)' 
                      : 'linear-gradient(180deg, #10b981 0%, rgba(16, 185, 129, 0.3) 100%)',
                    borderRadius: '4px 4px 0 0',
                    transition: 'height 0.8s ease'
                  }} />
                  
                  {/* Day label */}
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                    {day.dayName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        {/* Daily Challenges Card */}
        <div className="glass-panel" style={{ gridColumn: 'span 5', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ color: 'var(--text-secondary)', fontSize: '1rem', fontWeight: 500, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Award size={18} />
            Today's Challenges
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flex: 1, overflowY: 'auto', maxHeight: '200px' }}>
            {activeChallenges.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <p>No active challenges selected.</p>
                <p style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Visit the Insights tab to activate challenges!</p>
              </div>
            ) : (
              activeChallenges.map(challenge => {
                const isCompleted = todayLogs.some(log => log.challengeId === challenge.id);
                return (
                  <div 
                    key={challenge.id} 
                    className="glass-card" 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      opacity: isCompleted ? 0.6 : 1,
                      borderLeft: `3px solid ${isCompleted ? 'var(--primary)' : 'rgba(255,255,255,0.08)'}`
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>{challenge.title}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        Save: <span style={{ color: 'var(--primary)', fontWeight: 600 }}>-{challenge.saving} kg CO₂</span>
                      </p>
                    </div>
                    
                    {isCompleted ? (
                      <div style={{ 
                        background: 'rgba(16, 185, 129, 0.1)', 
                        color: 'var(--primary)', 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        fontSize: '0.75rem', 
                        fontWeight: 600,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2px'
                      }}>
                        <Check size={12} /> Done
                      </div>
                    ) : (
                      <button 
                        onClick={() => completeChallenge(challenge)}
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: 'var(--text-primary)',
                          borderRadius: '50%',
                          width: '28px',
                          height: '28px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          transition: 'var(--transition-smooth)'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'var(--primary)';
                          e.currentTarget.style.color = '#000';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                      >
                        <Check size={14} />
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
