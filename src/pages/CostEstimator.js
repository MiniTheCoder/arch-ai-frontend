import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const QUALITY_OPTIONS = [
  { value: '1500', label: 'Standard', icon: '🏠', color: '#22c55e', desc: '₹1,500/sq.ft', detail: 'Basic finish, local materials' },
  { value: '2000', label: 'Premium', icon: '🏢', color: '#3b82f6', desc: '₹2,000/sq.ft', detail: 'Good finish, branded materials' },
  { value: '2500', label: 'Luxury', icon: '🏰', color: '#f59e0b', desc: '₹2,500/sq.ft', detail: 'High-end finish, imported materials' },
];

const BREAKDOWN_ITEMS = [
  { key: 'steel',      label: 'Steel & TMT Bars',             icon: '⚙️', pct: 0.24, color: '#ef4444' },
  { key: 'cement',     label: 'Cement & RCC Work',            icon: '🏗️', pct: 0.16, color: '#f59e0b' },
  { key: 'bricksSand', label: 'Bricks, Sand & Aggregate',     icon: '🧱', pct: 0.20, color: '#8b5cf6' },
  { key: 'labor',      label: 'Labor & Supervision',          icon: '👷', pct: 0.25, color: '#3b82f6' },
  { key: 'finishing',  label: 'Plumbing, Electrical & Finish',icon: '✨', pct: 0.15, color: '#22c55e' },
];

const PHASE_ITEMS = [
  { label: 'Foundation & Plinth', pct: 0.15, icon: '⬇️' },
  { label: 'Superstructure (RCC + Masonry)', pct: 0.40, icon: '🏗️' },
  { label: 'Finishes & Interiors', pct: 0.25, icon: '🎨' },
  { label: 'MEP (Plumbing, Electrical, HVAC)', pct: 0.20, icon: '⚡' },
];

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function AnimatedBar({ pct, color, delay }) {
  return (
    <div style={{ flex: 1, height: '100%', background: 'rgba(255,255,255,0.04)', borderRadius: 4, overflow: 'hidden' }}>
      <div style={{
        width: `${pct * 100}%`, height: '100%',
        background: `linear-gradient(90deg, ${color}, ${color}cc)`,
        borderRadius: 4,
        animation: `slideInLeft 0.8s ease both`,
        animationDelay: delay,
        boxShadow: `0 0 10px ${color}40`,
      }} />
    </div>
  );
}

function CostEstimator() {
  const navigate = useNavigate();
  const [plotArea, setPlotArea] = useState('');
  const [floors, setFloors] = useState('1');
  const [quality, setQuality] = useState('1500');
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('breakdown');

  const formatCurrency = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  const formatLakhs = (amount) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    return formatCurrency(amount);
  };

  const calculateCost = () => {
    const area = parseFloat(plotArea);
    const numFloors = parseInt(floors);
    const rate = parseInt(quality);
    if (!area || area <= 0) return;

    const totalBuiltupArea = area * numFloors;
    const totalCost = totalBuiltupArea * rate;

    const breakdown = {};
    BREAKDOWN_ITEMS.forEach(item => { breakdown[item.key] = totalCost * item.pct; });

    const phases = {};
    PHASE_ITEMS.forEach(item => { phases[item.label] = totalCost * item.pct; });

    setResults({ totalArea: totalBuiltupArea, totalCost, breakdown, phases, rate, numFloors });
  };

  const selectedQuality = QUALITY_OPTIONS.find(q => q.value === quality);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(245,158,11,0.07)', top: -100, right: -50 }} />
      <FloatingOrb style={{ width: 300, height: 300, background: 'rgba(59,130,246,0.05)', bottom: 0, left: 0 }} />
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />

      {/* Header */}
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate('/')}>← Home</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>💰</div>
          <h1 style={{ color: 'var(--accent-gold)', fontSize: 18, margin: 0 }}>Cost Estimator</h1>
        </div>
        <span className="badge badge-gold" style={{ marginLeft: 'auto' }}>INR Based</span>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1060, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 28, alignItems: 'start' }}>

          {/* INPUT PANEL */}
          <div className="animate-fadeInUp">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 20, padding: '32px' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 6 }}>Project Parameters</h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 28 }}>Enter your building details to get a full cost breakdown</p>

              {/* Plot Area */}
              <div style={{ marginBottom: 22 }}>
                <label className="label">📐 Plot / Floor Area</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input
                    type="number"
                    className="input-field"
                    placeholder="e.g. 1800"
                    value={plotArea}
                    onChange={e => setPlotArea(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '13px 16px', color: 'var(--text-muted)', fontSize: 14, whiteSpace: 'nowrap' }}>sq.ft</div>
                </div>
              </div>

              {/* Floors */}
              <div style={{ marginBottom: 22 }}>
                <label className="label">🏢 Number of Floors</label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[{ v: '1', l: 'G' }, { v: '2', l: 'G+1' }, { v: '3', l: 'G+2' }, { v: '4', l: 'G+3' }, { v: '5', l: 'G+4' }].map(f => (
                    <button
                      key={f.v}
                      onClick={() => setFloors(f.v)}
                      style={{
                        flex: 1, minWidth: 56, padding: '10px 8px',
                        borderRadius: 10, border: `1px solid ${floors === f.v ? 'rgba(245,158,11,0.5)' : 'var(--border-default)'}`,
                        background: floors === f.v ? 'rgba(245,158,11,0.1)' : 'var(--bg-input)',
                        color: floors === f.v ? 'var(--accent-gold)' : 'var(--text-secondary)',
                        fontWeight: floors === f.v ? 700 : 400,
                        cursor: 'pointer', fontSize: 13,
                        transition: 'all 0.2s', fontFamily: 'var(--font-body)',
                      }}
                    >{f.l}</button>
                  ))}
                </div>
              </div>

              {/* Quality */}
              <div style={{ marginBottom: 28 }}>
                <label className="label">🏆 Construction Grade</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {QUALITY_OPTIONS.map(q => (
                    <div
                      key={q.value}
                      onClick={() => setQuality(q.value)}
                      style={{
                        padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
                        border: `1px solid ${quality === q.value ? q.color + '60' : 'var(--border-default)'}`,
                        background: quality === q.value ? q.color + '0f' : 'var(--bg-input)',
                        display: 'flex', alignItems: 'center', gap: 14,
                        transition: 'all 0.2s',
                      }}
                    >
                      <span style={{ fontSize: 26 }}>{q.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: quality === q.value ? q.color : 'var(--text-primary)' }}>{q.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{q.detail}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: quality === q.value ? q.color : 'var(--text-secondary)' }}>{q.desc}</div>
                        {quality === q.value && <div style={{ fontSize: 11, color: q.color, marginTop: 2 }}>✓ Selected</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={calculateCost}
                disabled={!plotArea}
                style={{ width: '100%', justifyContent: 'center', fontSize: 16 }}
              >
                💰 Generate Estimate
              </button>
            </div>
          </div>

          {/* RESULTS PANEL */}
          <div className="animate-fadeInUp delay-1">
            {results ? (
              <div className="animate-scaleIn">
                {/* Total Cost Card */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(217,119,6,0.06))',
                  border: '1px solid rgba(245,158,11,0.25)',
                  borderRadius: 20, padding: '28px 32px', marginBottom: 20,
                  boxShadow: '0 8px 32px rgba(245,158,11,0.1)',
                }}>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>📊 Estimated Total Project Cost</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, color: 'var(--accent-gold)', marginBottom: 8 }}>
                    {formatLakhs(results.totalCost)}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {results.totalArea.toLocaleString()} sq.ft built-up · {selectedQuality.label} · {results.numFloors} floor{results.numFloors > 1 ? 's' : ''}
                  </div>

                  {/* Mini stats */}
                  <div style={{ display: 'flex', gap: 20, marginTop: 20, paddingTop: 20, borderTop: '1px solid rgba(245,158,11,0.15)' }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Per Sq.Ft Rate</div>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{results.rate.toLocaleString()}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Total Built-Up</div>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{results.totalArea.toLocaleString()} sq.ft</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Grade</div>
                      <div style={{ fontWeight: 700, color: selectedQuality.color }}>{selectedQuality.label}</div>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: 4, marginBottom: 16, background: 'var(--bg-card)', borderRadius: 12, padding: 4, border: '1px solid var(--border-default)' }}>
                  {[{ id: 'breakdown', label: '📦 Material Breakdown' }, { id: 'phase', label: '🏗️ Phase-wise' }].map(tab => (
                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                      style={{
                        flex: 1, padding: '8px 14px', borderRadius: 8, border: 'none',
                        background: activeTab === tab.id ? 'rgba(245,158,11,0.12)' : 'transparent',
                        color: activeTab === tab.id ? 'var(--accent-gold)' : 'var(--text-muted)',
                        fontWeight: activeTab === tab.id ? 600 : 400, fontSize: 13,
                        cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'var(--font-body)',
                        borderBottom: activeTab === tab.id ? '2px solid var(--accent-gold)' : '2px solid transparent',
                      }}
                    >{tab.label}</button>
                  ))}
                </div>

                {/* Breakdown content */}
                <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 20, padding: '24px 28px' }}>
                  {activeTab === 'breakdown' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      {BREAKDOWN_ITEMS.map((item, i) => (
                        <div key={item.key}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span>{item.icon}</span>
                              <div>
                                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{(item.pct * 100).toFixed(0)}% of total</div>
                              </div>
                            </div>
                            <div style={{ textAlign: 'right', fontFamily: 'var(--font-display)', fontWeight: 700, color: item.color }}>{formatLakhs(results.breakdown[item.key])}</div>
                          </div>
                          <div style={{ height: 8, display: 'flex', borderRadius: 4, overflow: 'hidden' }}>
                            <AnimatedBar pct={item.pct} color={item.color} delay={`${i * 0.1}s`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'phase' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      {PHASE_ITEMS.map((item, i) => (
                        <div key={item.label}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span>{item.icon}</span>
                              <div>
                                <div style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{(item.pct * 100).toFixed(0)}% of total</div>
                              </div>
                            </div>
                            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-gold)' }}>{formatLakhs(results.totalCost * item.pct)}</div>
                          </div>
                          <div style={{ height: 8, display: 'flex', borderRadius: 4, overflow: 'hidden' }}>
                            <AnimatedBar pct={item.pct} color="#f59e0b" delay={`${i * 0.1}s`} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div style={{
                background: 'var(--bg-card)', border: '1px dashed var(--border-default)',
                borderRadius: 20, padding: '60px 32px', textAlign: 'center', color: 'var(--text-muted)',
              }}>
                <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>💰</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text-secondary)', marginBottom: 8 }}>Cost estimate appears here</div>
                <div style={{ fontSize: 13, lineHeight: 1.6 }}>Enter your plot area, select number of floors and construction grade, then hit Generate Estimate.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CostEstimator;