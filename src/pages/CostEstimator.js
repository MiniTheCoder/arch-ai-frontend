import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CostEstimator() {
  const navigate = useNavigate();

  // State for user inputs
  const [plotArea, setPlotArea] = useState('');
  const [floors, setFloors] = useState('1');
  const [quality, setQuality] = useState('1500'); // Default to Standard (1500/sqft)
  
  // State for results
  const [results, setResults] = useState(null);

  const calculateCost = () => {
    const area = parseFloat(plotArea);
    const numFloors = parseInt(floors);
    const rate = parseInt(quality);

    if (!area || area <= 0) return;

    // Core Math
    const totalBuiltupArea = area * numFloors;
    const totalCost = totalBuiltupArea * rate;

    // Industry Standard Percentage Breakdown
    setResults({
      totalArea: totalBuiltupArea,
      totalCost: totalCost,
      breakdown: {
        steel: totalCost * 0.24,     // 24% for Steel
        cement: totalCost * 0.16,    // 16% for Cement
        bricksSand: totalCost * 0.20,// 20% for Bricks, Sand, Aggregate
        labor: totalCost * 0.25,     // 25% for Labor
        finishing: totalCost * 0.15  // 15% for Plumbing, Electrical, Paint, Tiles
      }
    });
  };

  // Helper to format currency neatly
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#131314', color: '#e3e3e3', fontFamily: 'system-ui, -apple-system, sans-serif', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ padding: '24px 40px', borderBottom: '1px solid #2d2f34', display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: '#8e8e8e', cursor: 'pointer', fontSize: '24px', display: 'flex', alignItems: 'center' }}>
          ←
        </button>
        <h1 style={{ fontSize: '20px', margin: 0, fontWeight: '600', color: '#f59e0b' }}>💰 Project Cost Estimator</h1>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '40px 24px', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '800px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          {/* Input Panel */}
          <div style={{ background: '#1e1f22', padding: '32px', borderRadius: '16px', border: '1px solid #2d2f34', height: 'fit-content' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 24px 0', color: '#fff' }}>Project Parameters</h2>
            
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#8e8e8e', marginBottom: '8px' }}>Plot Area (sq. ft)</label>
              <input 
                type="number" 
                value={plotArea} 
                onChange={(e) => setPlotArea(e.target.value)}
                placeholder="e.g. 1800"
                style={{ width: '100%', background: '#131314', border: '1px solid #333', color: '#fff', padding: '12px 16px', borderRadius: '8px', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#8e8e8e', marginBottom: '8px' }}>Number of Floors</label>
              <select 
                value={floors} 
                onChange={(e) => setFloors(e.target.value)}
                style={{ width: '100%', background: '#131314', border: '1px solid #333', color: '#fff', padding: '12px 16px', borderRadius: '8px', fontSize: '16px', outline: 'none', boxSizing: 'border-box', appearance: 'none' }}
              >
                <option value="1">1 (Ground Only)</option>
                <option value="2">2 (G + 1)</option>
                <option value="3">3 (G + 2)</option>
                <option value="4">4 (G + 3)</option>
              </select>
            </div>

            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#8e8e8e', marginBottom: '8px' }}>Construction Quality</label>
              <select 
                value={quality} 
                onChange={(e) => setQuality(e.target.value)}
                style={{ width: '100%', background: '#131314', border: '1px solid #333', color: '#fff', padding: '12px 16px', borderRadius: '8px', fontSize: '16px', outline: 'none', boxSizing: 'border-box', appearance: 'none' }}
              >
                <option value="1500">Standard (₹1,500/sq.ft)</option>
                <option value="2000">Premium (₹2,000/sq.ft)</option>
                <option value="2500">Luxury (₹2,500/sq.ft)</option>
              </select>
            </div>

            <button 
              onClick={calculateCost}
              disabled={!plotArea}
              style={{ width: '100%', background: plotArea ? '#f59e0b' : '#333', color: plotArea ? '#131314' : '#666', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: plotArea ? 'pointer' : 'default', transition: '0.2s' }}
            >
              Generate Estimate
            </button>
          </div>

          {/* Results Panel */}
          {results ? (
            <div style={{ background: '#1e1f22', padding: '32px', borderRadius: '16px', border: '1px solid #f59e0b', animation: 'fadeIn 0.4s ease' }}>
              <p style={{ fontSize: '14px', color: '#8e8e8e', margin: '0 0 8px 0' }}>Estimated Total Cost</p>
              <h2 style={{ fontSize: '36px', color: '#f59e0b', margin: '0 0 24px 0' }}>{formatCurrency(results.totalCost)}</h2>
              
              <p style={{ fontSize: '14px', color: '#8e8e8e', margin: '0 0 16px 0', paddingBottom: '16px', borderBottom: '1px solid #333' }}>
                Based on {results.totalArea.toLocaleString()} sq.ft of total built-up area.
              </p>

              <h3 style={{ fontSize: '16px', color: '#fff', marginBottom: '16px' }}>Cost Breakdown</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#c4c4c4', fontSize: '15px' }}>🏗️ Steel (24%)</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(results.breakdown.steel)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#c4c4c4', fontSize: '15px' }}>🧱 Cement (16%)</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(results.breakdown.cement)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#c4c4c4', fontSize: '15px' }}>⏳ Bricks & Sand (20%)</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(results.breakdown.bricksSand)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#c4c4c4', fontSize: '15px' }}>👷 Labor (25%)</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(results.breakdown.labor)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#c4c4c4', fontSize: '15px' }}>✨ Finishing (15%)</span>
                  <span style={{ fontWeight: '500' }}>{formatCurrency(results.breakdown.finishing)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed #333', borderRadius: '16px', padding: '32px', textAlign: 'center', color: '#666' }}>
              Enter your plot details and hit generate to see the full cost breakdown.
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CostEstimator;