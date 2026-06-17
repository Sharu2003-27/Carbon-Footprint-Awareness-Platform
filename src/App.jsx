import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Tracker from './components/Tracker';
import Insights from './components/Insights';
import History from './components/History';
import { REDUCTION_CHALLENGES } from './utils/carbonModel';
import { 
  Leaf, 
  LayoutDashboard, 
  PlusCircle, 
  Lightbulb, 
  History as HistoryIcon,
  Globe
} from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // App States
  const [logs, setLogs] = useState([]);
  const [activeChallenges, setActiveChallenges] = useState([]);
  const [dailyBudget, setDailyBudget] = useState(13); // Default target (global avg targets)
  const [region, setRegion] = useState('global');
  // Initial Load from LocalStorage or Fallback Mock Data
  useEffect(() => {
    const storedLogs = localStorage.getItem('eco_logs');
    const storedChallenges = localStorage.getItem('eco_challenges');
    const storedBudget = localStorage.getItem('eco_budget');
    const storedRegion = localStorage.getItem('eco_region');
    if (storedBudget) setDailyBudget(parseInt(storedBudget));
    if (storedRegion) setRegion(storedRegion);
    // Initial Logs Fallback (Past 6 days for a realistic dashboard on first open)
    if (storedLogs) {
      setLogs(JSON.parse(storedLogs));
    } else {
      const mockLogs = [];
      const today = new Date();
      
      const activities = [
        { category: 'transportation', type: 'car_petrol', typeName: 'Petrol Car', val: 35, unit: 'km', emissions: 6.3 },
        { category: 'energy', type: 'electricity', typeName: 'Electricity (Grid)', val: 18, unit: 'kWh', emissions: 6.3 },
        { category: 'food', type: 'medium_meat', typeName: 'Medium Meat Eater Day', val: 1, unit: 'day(s)', emissions: 6.0 },
        { category: 'waste', type: 'general', typeName: 'Landfill / General Waste', val: 4, unit: 'kg', emissions: 2.0 },
        { category: 'transportation', type: 'bus', typeName: 'Bus', val: 20, unit: 'km', emissions: 1.6 },
        { category: 'energy', type: 'gas', typeName: 'Natural Gas', val: 10, unit: 'kWh', emissions: 2.0 },
        { category: 'food', type: 'vegetarian', typeName: 'Vegetarian Day', val: 1, unit: 'day(s)', emissions: 2.5 },
        { category: 'transportation', type: 'train', typeName: 'Train', val: 45, unit: 'km', emissions: 1.35 },
        { category: 'food', type: 'vegan', typeName: 'Vegan Day', val: 1, unit: 'day(s)', emissions: 1.5 }
      ];
      // Generate history
      for (let i = 6; i > 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        // Randomly select 2-3 activities per mock day
        const dayActivitiesCount = 2 + Math.floor(Math.random() * 2);
        for (let j = 0; j < dayActivitiesCount; j++) {
          const act = activities[Math.floor(Math.random() * activities.length)];
          mockLogs.push({
            id: `mock-${i}-${j}`,
            date: dateStr,
            category: act.category,
            type: act.type,
            typeName: act.typeName,
            value: act.val,
            unit: act.unit,
            emissions: act.emissions
          });
        }
      }
      // Add a couple items for today to give immediate content
      const todayStr = today.toISOString().split('T')[0];
      mockLogs.push(
        {
          id: 'mock-today-1',
          date: todayStr,
          category: 'transportation',
          type: 'car_hybrid',
          typeName: 'Hybrid Car',
          value: 15,
          unit: 'km',
          emissions: 1.5
        },
        {
          id: 'mock-today-2',
          date: todayStr,
          category: 'food',
          type: 'vegetarian',
          typeName: 'Vegetarian Day',
          value: 1,
          unit: 'day(s)',
          emissions: 2.5
        }
      );
      setLogs(mockLogs);
      localStorage.setItem('eco_logs', JSON.stringify(mockLogs));
    }
    // Initial Challenges Fallback (Activate first 2 by default)
    if (storedChallenges) {
      setActiveChallenges(JSON.parse(storedChallenges));
    } else {
      const defaultChallenges = [REDUCTION_CHALLENGES[0], REDUCTION_CHALLENGES[1]];
      setActiveChallenges(defaultChallenges);
      localStorage.setItem('eco_challenges', JSON.stringify(defaultChallenges));
    }
  }, []);
  // Save changes helper
  const saveLogs = (newLogs) => {
    setLogs(newLogs);
    localStorage.setItem('eco_logs', JSON.stringify(newLogs));
  };
  const saveChallenges = (newChallenges) => {
    setActiveChallenges(newChallenges);
    localStorage.setItem('eco_challenges', JSON.stringify(newChallenges));
  };
  // State Modification Operations
  const handleAddLog = (log) => {
    const updated = [...logs, log];
    saveLogs(updated);
  };
  const handleDeleteLog = (id) => {
    const updated = logs.filter(log => log.id !== id);
    saveLogs(updated);
  };
  // Toggle challenge active status
  const handleToggleChallenge = (challenge) => {
    const exists = activeChallenges.some(c => c.id === challenge.id);
    let updated = [];
    if (exists) {
      updated = activeChallenges.filter(c => c.id !== challenge.id);
    } else {
      updated = [...activeChallenges, challenge];
    }
    saveChallenges(updated);
  };
  // Complete a challenge for today
  const handleCompleteChallenge = (challenge) => {
    const todayStr = new Date().toISOString().split('T')[0];
    
    // Check if already completed today
    const alreadyCompleted = logs.some(log => log.date === todayStr && log.challengeId === challenge.id);
    if (alreadyCompleted) return;
    const challengeLog = {
      id: `challenge-${Date.now()}`,
      date: todayStr,
      category: 'challenge',
      challengeId: challenge.id,
      typeName: `Completed Challenge: ${challenge.title}`,
      value: 1,
      unit: 'times',
      emissions: -challenge.saving // negative emissions to show reduction offset
    };
    handleAddLog(challengeLog);
  };
  // Save targets when updated
  const handleSetBudget = (val) => {
    setDailyBudget(val);
    localStorage.setItem('eco_budget', val.toString());
  };
  const handleSetRegion = (val) => {
    setRegion(val);
    localStorage.setItem('eco_region', val);
  };
  // Today totals for the header mini tracker
  const todayStr = new Date().toISOString().split('T')[0];
  const todayEmissions = logs
    .filter(log => log.date === todayStr)
    .reduce((sum, log) => sum + (log.emissions || 0), 0);
  return (
    
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Sticky Premium Header */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(7, 10, 19, 0.75)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-glass)',
        padding: '1rem 2rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#070a13'
            }}>
              <Leaf size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '-0.03em' }}>
                Terra<span className="gradient-text">Track</span>
              </h1>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginTop: '-2px' }}>Carbon Analytics Engine</span>
            </div>
          </div>
          {/* Navigation Tabs */}
          <nav className="tabs-container">
            <button 
              className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <LayoutDashboard size={14} />
              Dashboard
            </button>
            <button 
              className={`tab-btn ${activeTab === 'track' ? 'active' : ''}`}
              onClick={() => setActiveTab('track')}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <PlusCircle size={14} />
              Log Activity
            </button>
            <button 
              className={`tab-btn ${activeTab === 'insights' ? 'active' : ''}`}
              onClick={() => setActiveTab('insights')}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Lightbulb size={14} />
              Insights
            </button>
            <button 
              className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <HistoryIcon size={14} />
              History
            </button>
          </nav>
          {/* Quick Header Metric */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem', 
            background: 'rgba(255,255,255,0.03)', 
            padding: '0.4rem 0.8rem', 
            borderRadius: '20px', 
            border: '1px solid var(--border-glass)'
          }}>
            <Globe size={14} style={{ color: 'var(--secondary)' }} />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Today: <strong style={{ color: todayEmissions > dailyBudget ? 'var(--accent)' : 'var(--primary)' }}>
                {Math.max(0, todayEmissions).toFixed(1)} kg
              </strong>
            </span>
          </div>
        </div>
      </header>
      
      {/* Main Layout Container */}
      <main style={{
        flex: 1,
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '2.5rem 2rem 4rem 2rem'
      }}>
        {activeTab === 'dashboard' && (
          <Dashboard 
            logs={logs} 
            activeChallenges={activeChallenges}
            completeChallenge={handleCompleteChallenge}
            dailyBudget={dailyBudget}
            regionalAverage={region === 'global' ? 13.0 : region === 'us' ? 44.0 : region === 'europe' ? 22.0 : 5.5}
          />
        )}
      
        {activeTab === 'track' && (
          <Tracker onAddLog={handleAddLog} />
        )}
        {activeTab === 'insights' && (
          <Insights 
            activeChallenges={activeChallenges}
            toggleChallenge={handleToggleChallenge}
            dailyBudget={dailyBudget}
            setDailyBudget={handleSetBudget}
            region={region}
            setRegion={handleSetRegion}
          />
        )}
        {activeTab === 'history' && (
          <History 
            logs={logs} 
            onDeleteLog={handleDeleteLog}
          />
        )}
      </main>
      {/* Premium Footer */}
      <footer style={{
        background: 'rgba(2, 4, 8, 0.4)',
        borderTop: '1px solid var(--border-glass)',
        padding: '2rem',
        marginTop: 'auto',
        textAlign: 'center',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p>© 2026 TerraTrack Inc. Designed for planetary healing.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Ready for GCP Cloud Run</span>
            <span style={{ color: 'var(--text-secondary)' }}>Privacy Policy</span>
          </div>
        </div> 
      </footer>
    </div>
  );
};

export default App;
