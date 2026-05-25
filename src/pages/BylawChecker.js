import ReactMarkdown from 'react-markdown';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mistral } from '@mistralai/mistralai';

const client = new Mistral({ apiKey: process.env.REACT_APP_MISTRAL_API_KEY });

const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune',
  'Kolkata', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
  'Nagpur', 'Patna', 'Indore', 'Bhopal', 'Coimbatore', 'Kochi',
  'Chandigarh', 'Vadodara', 'Agra', 'Nashik', 'Noida', 'Gurgaon',
];

const BUILDING_TYPES = [
  { value: 'Residential', label: '🏠 Residential', desc: 'Houses, apartments, flats' },
  { value: 'Commercial', label: '🏢 Commercial', desc: 'Offices, shops, malls' },
  { value: 'Mixed Use', label: '🏙️ Mixed Use', desc: 'Residential + commercial' },
  { value: 'Industrial', label: '🏭 Industrial', desc: 'Factories, warehouses' },
  { value: 'Institutional', label: '🏫 Institutional', desc: 'Schools, hospitals' },
];

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function BylawChecker() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ city: '', plotSize: '', buildingType: '', floors: '' });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const isFormValid = formData.city && formData.plotSize && formData.buildingType && formData.floors;

  const handleCheck = async () => {
    if (!isFormValid) return;
    setLoading(true);
    setResult('');
    setError('');

    const prompt = `You are an expert on Indian building bylaws and NBC (National Building Code) 2016 regulations.

User wants to build in ${formData.city}:
- Plot Size: ${formData.plotSize} square meters
- Building Type: ${formData.buildingType}
- Number of Floors: ${formData.floors}

Provide a detailed, structured analysis with these exact sections:

## 📐 FAR (Floor Area Ratio)
State the permitted FAR value and total allowed built-up area calculation.

## 🏗️ Ground Coverage
State the maximum ground coverage percentage and area in sq.m.

## 📏 Setbacks Required
Provide exact setback distances:
- Front Setback: X meters
- Rear Setback: X meters  
- Side Setbacks: X meters (each side)

## 📊 Maximum Height Allowed
State the maximum permissible height in meters and approximate number of floors.

## 🚗 Parking Requirements
Number of car parks and two-wheeler spaces required based on building type and area.

## ⚠️ Special Conditions
Any specific rules, fire NOC requirements, tree preservation, or zone-specific regulations.

## ✅ Quick Summary
A 2-line plain English summary of what they can build.

Be specific to ${formData.city} local bylaws where different from NBC. Format clearly with the emoji headings shown above.`;

    try {
      const response = await client.chat.complete({
        model: 'mistral-small-latest',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
      });
      setResult(response.choices[0].message.content);
    } catch (err) {
      setError('Failed to connect. Please check your API key or try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleExportPDF = () => {
    import('html2pdf.js').then(({ default: html2pdf }) => {
      const element = document.getElementById('bylaw-result');
      html2pdf().set({
        margin: 15,
        filename: `ArchAI_Bylaws_${formData.city}_${Date.now()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, backgroundColor: '#0d1117' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(element).save();
    });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(34,197,94,0.07)', top: -100, right: -50 }} />
      <FloatingOrb style={{ width: 300, height: 300, background: 'rgba(245,158,11,0.05)', bottom: 0, left: -50 }} />
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none' }} />

      {/* Header */}
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate('/')}>← Home</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚖️</div>
          <h1 style={{ color: '#22c55e', fontSize: 18, margin: 0 }}>Bylaw Checker</h1>
        </div>
        <span className="badge badge-green" style={{ marginLeft: 'auto' }}>NBC 2016</span>
      </div>

      {/* Main */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1000, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 28, alignItems: 'start' }}>

          {/* INPUT PANEL */}
          <div className="animate-fadeInUp">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 20, padding: '32px', marginBottom: 20 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginBottom: 6, color: 'var(--text-primary)' }}>Project Details</h2>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 28 }}>Fill in your building parameters for an instant bylaw analysis</p>

              {/* City */}
              <div style={{ marginBottom: 20 }}>
                <label className="label">📍 City</label>
                <div style={{ position: 'relative' }}>
                  <input
                    list="cities-list"
                    className="input-field"
                    placeholder="Type or select city (e.g. Mumbai)"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                  />
                  <datalist id="cities-list">
                    {INDIAN_CITIES.map(c => <option key={c} value={c} />)}
                  </datalist>
                </div>
              </div>

              {/* Plot Size */}
              <div style={{ marginBottom: 20 }}>
                <label className="label">📐 Plot Size</label>
                <div style={{ position: 'relative', display: 'flex', gap: 10 }}>
                  <input
                    type="number"
                    className="input-field"
                    placeholder="e.g. 250"
                    value={formData.plotSize}
                    onChange={e => setFormData({ ...formData, plotSize: e.target.value })}
                    style={{ flex: 1 }}
                  />
                  <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 8, padding: '13px 16px', color: 'var(--text-muted)', fontSize: 14, whiteSpace: 'nowrap' }}>
                    sq. meters
                  </div>
                </div>
              </div>

              {/* Building Type */}
              <div style={{ marginBottom: 20 }}>
                <label className="label">🏗️ Building Type</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {BUILDING_TYPES.map(type => (
                    <div
                      key={type.value}
                      onClick={() => setFormData({ ...formData, buildingType: type.value })}
                      style={{
                        padding: '12px 16px',
                        borderRadius: 10,
                        border: `1px solid ${formData.buildingType === type.value ? 'rgba(34,197,94,0.5)' : 'var(--border-default)'}`,
                        background: formData.buildingType === type.value ? 'rgba(34,197,94,0.08)' : 'var(--bg-input)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: formData.buildingType === type.value ? '#22c55e' : 'var(--text-primary)' }}>{type.label}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{type.desc}</div>
                      </div>
                      {formData.buildingType === type.value && <span style={{ color: '#22c55e', fontSize: 18 }}>✓</span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Floors */}
              <div style={{ marginBottom: 28 }}>
                <label className="label">🏢 Number of Floors</label>
                <input
                  type="number"
                  min="1" max="50"
                  className="input-field"
                  placeholder="e.g. 3"
                  value={formData.floors}
                  onChange={e => setFormData({ ...formData, floors: e.target.value })}
                />
              </div>

              <button
                className="btn-primary"
                onClick={handleCheck}
                disabled={loading || !isFormValid}
                style={{ width: '100%', justifyContent: 'center', background: isFormValid && !loading ? 'linear-gradient(135deg, #22c55e, #16a34a)' : undefined, boxShadow: isFormValid && !loading ? '0 4px 15px rgba(34,197,94,0.3)' : undefined }}
              >
                {loading ? (
                  <>
                    <span className="typing-indicator" style={{ display: 'inline-flex' }}><span /><span /><span /></span>
                    Analyzing Bylaws...
                  </>
                ) : '⚖️ Check Bylaws'}
              </button>
            </div>

            {/* Info card */}
            <div style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 14, padding: '16px 20px' }}>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                <strong style={{ color: 'var(--accent-gold)' }}>ℹ️ Note:</strong> Results are based on NBC 2016 & local bylaws. Always verify with your local municipal authority before construction.
              </div>
            </div>
          </div>

          {/* RESULTS PANEL */}
          <div className="animate-fadeInUp delay-1">
            {loading && (
              <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 20, padding: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 28 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>⚖️</div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>Analyzing for {formData.city}...</div>
                    <div className="typing-indicator"><span /><span /><span /></div>
                  </div>
                </div>
                {[200, 160, 180, 120].map((w, i) => (
                  <div key={i} className="skeleton" style={{ height: 16, width: `${w}px`, maxWidth: '100%', marginBottom: 12 }} />
                ))}
              </div>
            )}

            {error && (
              <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 20, padding: 28, textAlign: 'center', color: '#ef4444' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>⚠️</div>
                <div style={{ fontWeight: 600, marginBottom: 8 }}>Connection Error</div>
                <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{error}</div>
              </div>
            )}

            {result && !loading && (
              <div className="animate-scaleIn" style={{ background: 'var(--bg-card)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: 20, padding: 32, boxShadow: '0 8px 32px rgba(34,197,94,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 16, borderBottom: '1px solid var(--border-default)' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>📊 Bylaw Analysis</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{formData.city} · {formData.buildingType} · {formData.plotSize} sqm · {formData.floors} floors</div>
                  </div>
                  <button onClick={handleExportPDF} className="btn-ghost" style={{ fontSize: 13 }}>📄 Export PDF</button>
                </div>
                <div id="bylaw-result" className="markdown-result">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              </div>
            )}

            {!result && !loading && !error && (
              <div style={{ background: 'var(--bg-card)', border: '1px dashed var(--border-default)', borderRadius: 20, padding: '48px 32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>⚖️</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text-secondary)', marginBottom: 8 }}>Results appear here</div>
                <div style={{ fontSize: 13 }}>Fill in the project details and click "Check Bylaws" to get your instant analysis.</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BylawChecker;