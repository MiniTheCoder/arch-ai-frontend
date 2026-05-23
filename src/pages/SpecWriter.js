import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SpecWriter() {
  const navigate = useNavigate();

  // Specification Database
  const specDatabase = {
    earthwork: {
      title: "Earthwork & Excavation",
      text: "Earthwork in excavation in all kinds of soil including disposal of excavated earth, lead upto 50m and lift upto 1.5m, disposed earth to be levelled and neatly dressed. Trenches to be kept free from water during execution. Compaction of original ground to achieve 95% of standard proctor density as per NBC guidelines."
    },
    concrete: {
      title: "RCC (Reinforced Cement Concrete)",
      text: "Providing and laying in position machine batched and machine mixed design mix M-25 grade cement concrete for reinforced cement concrete work, using cement content as per approved design mix. Including curing, compaction with mechanical vibrators, but excluding the cost of centering, shuttering, finishing and reinforcement."
    },
    masonry: {
      title: "Brick Masonry",
      text: "Brick work with common burnt clay machine moulded bricks of class designation 12.5 in superstructure above plinth level. Laid in Cement mortar 1:4 (1 cement : 4 coarse sand). Bricks to be soaked in water before use. Joints to be raked out to a depth of 15mm as the work proceeds."
    },
    plastering: {
      title: "Cement Plastering",
      text: "12 mm thick cement plaster of mix 1:6 (1 cement : 6 fine sand) on the smooth side of brick work. Surface to be cleaned and thoroughly wetted before plastering. Finished with a floating coat of neat cement and cured for a minimum of 7 days."
    },
    flooring: {
      title: "Vitrified Tile Flooring",
      text: "Providing and laying Vitrified tiles in floor in sizes 600x600mm (thickness specified by manufacturer) with water absorption less than 0.08% and conforming to IS: 15622. Laid on 20mm thick cement mortar 1:4 (1 cement : 4 coarse sand), including pointing the joints with white cement and matching pigment."
    }
  };

  const [category, setCategory] = useState('masonry');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(specDatabase[category].text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#131314', color: '#e3e3e3', fontFamily: 'system-ui, -apple-system, sans-serif', display: 'flex', flexDirection: 'column' }}>
      
      {/* Header */}
      <div style={{ padding: '24px 40px', borderBottom: '1px solid #2d2f34', display: 'flex', alignItems: 'center', gap: '24px' }}>
        <button onClick={() => navigate('/')} style={{ background: 'transparent', border: 'none', color: '#8e8e8e', cursor: 'pointer', fontSize: '24px', display: 'flex', alignItems: 'center' }}>
          ←
        </button>
        <h1 style={{ fontSize: '20px', margin: 0, fontWeight: '600', color: '#8b5cf6' }}>📝 Specification Writer</h1>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', padding: '40px 24px', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '800px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          
          {/* Input Panel */}
          <div style={{ background: '#1e1f22', padding: '32px', borderRadius: '16px', border: '1px solid #2d2f34', height: 'fit-content' }}>
            <h2 style={{ fontSize: '18px', margin: '0 0 24px 0', color: '#fff' }}>Select Component</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <label style={{ display: 'block', fontSize: '14px', color: '#8e8e8e', marginBottom: '8px' }}>Construction Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                style={{ width: '100%', background: '#131314', border: '1px solid #333', color: '#fff', padding: '12px 16px', borderRadius: '8px', fontSize: '16px', outline: 'none', boxSizing: 'border-box', appearance: 'none', cursor: 'pointer' }}
              >
                <option value="earthwork">Earthwork & Excavation</option>
                <option value="concrete">RCC (Concrete)</option>
                <option value="masonry">Brick Masonry</option>
                <option value="plastering">Cement Plastering</option>
                <option value="flooring">Tile Flooring</option>
              </select>
            </div>

            <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.5', margin: 0 }}>
              Select a category to instantly generate standard, NBC-compliant specification text for your project BOQs and reports.
            </p>
          </div>

          {/* Results Panel */}
          <div style={{ background: '#1e1f22', padding: '32px', borderRadius: '16px', border: '1px solid #8b5cf6', position: 'relative', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', color: '#fff', margin: 0 }}>{specDatabase[category].title}</h3>
              
              <button 
                onClick={handleCopy}
                style={{ background: copied ? '#22c55e' : '#2d2f34', border: 'none', color: '#fff', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {copied ? '✓ Copied!' : '📋 Copy Text'}
              </button>
            </div>
            
            <div style={{ background: '#131314', padding: '20px', borderRadius: '8px', border: '1px solid #333', flex: 1 }}>
              <p style={{ fontSize: '15px', color: '#c4c4c4', lineHeight: '1.7', margin: 0, fontFamily: 'monospace' }}>
                {specDatabase[category].text}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default SpecWriter;