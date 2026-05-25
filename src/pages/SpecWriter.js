import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const specDatabase = {
  earthwork:     { title: 'Earthwork & Excavation',           icon: '⛏️', color: '#f59e0b', tag: 'Civil' },
  concrete:      { title: 'RCC (Reinforced Cement Concrete)', icon: '🏗️', color: '#ef4444', tag: 'Structural' },
  masonry:       { title: 'Brick Masonry',                    icon: '🧱', color: '#f97316', tag: 'Civil' },
  plastering:    { title: 'Cement Plastering',                icon: '🖌️', color: '#8b5cf6', tag: 'Finishing' },
  flooring:      { title: 'Vitrified Tile Flooring',          icon: '⬜', color: '#3b82f6', tag: 'Finishing' },
  waterproofing: { title: 'Waterproofing Treatment',          icon: '💧', color: '#06b6d4', tag: 'Civil' },
  roofing:       { title: 'RCC Roof Slab',                    icon: '🏠', color: '#22c55e', tag: 'Structural' },
  steel:         { title: 'Structural Steel Work',            icon: '🔩', color: '#64748b', tag: 'Structural' },
  doors:         { title: 'Doors & Windows',                  icon: '🚪', color: '#a78bfa', tag: 'Joinery' },
  painting:      { title: 'Interior & Exterior Painting',     icon: '🎨', color: '#ec4899', tag: 'Finishing' },
  plumbing:      { title: 'Sanitary & Plumbing',              icon: '🔧', color: '#0ea5e9', tag: 'MEP' },
  electrical:    { title: 'Electrical Installations',         icon: '⚡', color: '#eab308', tag: 'MEP' },
};

const specTexts = {
  earthwork: `Earthwork in excavation in all kinds of soil including disposal of excavated earth, lead upto 50m and lift upto 1.5m, disposed earth to be levelled and neatly dressed. Trenches to be kept free from water during execution. Compaction of original ground to achieve 95% of Standard Proctor Density as per IS: 2720 (Part 7). Excavation shall be carried out to levels and dimensions shown on drawings. Any over-excavation shall be made good with lean concrete M-10. Dewatering, if required, shall be done by the contractor at no extra cost.`,

  concrete: `Providing and laying in position machine batched and machine mixed Design Mix M-25 grade cement concrete for reinforced cement concrete work using OPC 53 grade cement, conforming to IS: 456-2000. Concrete to be placed within 1.5 hours of mixing. Compaction with mechanical needle vibrators. Curing shall be done by ponding method for minimum 14 days. Water-Cement ratio shall not exceed 0.45. Cover to reinforcement: 40mm for footings, 25mm for beams & slabs, 40mm for columns. Mix Design shall be approved by Site Engineer before commencement.`,

  masonry: `Brick work with Common Burnt Clay Machine Moulded Bricks of Class Designation 12.5 (minimum compressive strength 12.5 N/mm²) conforming to IS: 1077-1992, in superstructure above plinth level, laid in Cement Mortar 1:4 (1 cement : 4 coarse sand). Bricks shall be thoroughly soaked in water for minimum 6 hours before use. Joints shall be raked out to a depth of 15mm as work proceeds and finished with pointing where required. Mortar joints shall not exceed 12mm. Scaffolding shall be provided by the contractor. Curing shall be done for minimum 7 days.`,

  plastering: `12mm thick Cement Plaster of mix 1:4 (1 cement : 4 fine sand) on rough side of brick/block work below plinth level and 12mm thick 1:6 (1 cement : 6 fine sand) on smooth side above plinth level. Surface to be cleaned, hacked, dampened and key coat (scratch coat) applied before plastering. Finished with a floating coat of neat cement slurry and cured for minimum 7 days. All corners shall be truly plumb and surfaces truly plane. External plasterwork shall be finished with waterproofing compound (0.5 kg per bag of cement) conforming to IS: 2645.`,

  flooring: `Providing and laying Vitrified Tiles of size 600x600mm (thickness as specified by manufacturer) with water absorption less than 0.08% and conforming to IS: 15622, with Breaking Strength not less than 1300N. Tiles to be laid over 20mm thick cement mortar bed 1:4 (1 cement : 4 coarse sand) including pointing of joints with white cement mixed with matching pigment. Joints shall be uniform and not exceed 2mm. Tiles shall be soaked in water for 2 hours before laying. Surface to be cleaned and finished to true level with variation not more than 2mm in 2m. Tiling to be cured for 7 days.`,

  waterproofing: `Providing and applying waterproofing treatment to concrete/masonry surfaces comprising of (i) preparation of surface by cleaning, removing loose particles, cracks to be V-grouted and filled with cement mortar 1:2; (ii) applying polymer-modified cement slurry (PMCS) as primer coat (iii) applying 2 coats of crystalline waterproofing compound conforming to IS: 2645, each coat 1.5mm thick; (iv) top protection screed 50mm thick cement concrete M-15 in roof/terrace. All corners and junctions to receive additional 150mm wide fabric reinforcement. Surface to be kept moist for 48 hours after application.`,

  roofing: `Providing and laying M-25 grade RCC roof slab 125mm thick as per structural drawings, including centering, shuttering, reinforcement as per design, machine mixed and compacted concrete with mechanical vibrators, curing for 14 days by ponding method. Shuttering to be erected and struck as per IS: 456 table 11 striking time. Slab to be cast in one continuous pour without construction joints wherever possible. Top surface to receive cement slurry finishing. Temporary openings for services to be cast-in. All embedded items (conduits, inserts, anchor bolts) to be placed before concreting.`,

  steel: `Providing, fabricating and erecting structural steel work as per IS: 800-2007 using HYSD bars / TMT bars Fe 500D conforming to IS: 1786-2008 for reinforcement or structural steel sections as per IS: 2062-2011 for steel structures. Welding to be done by qualified welders as per IS: 9595. All surfaces to be grit blasted to Sa 2.5 standard before application of 2 coats red oxide zinc chromate primer 50 microns DFT and 2 finish coats of synthetic enamel paint 40 microns DFT. All connections, bolts, splices as per approved structural drawings.`,

  doors: `Providing and fixing factory-made UPVC / Teak wood flush doors / openable windows of sizes as specified in schedule of doors and windows. Door frames of 100x75mm section, shutters 38mm thick, fitted with butt hinges 100mm (3 nos. per shutter), tower bolts 250mm (2 nos.), door stopper, 250mm draw back latch and Aldrop. Windows fitted with stays and peg fasteners. All hardware of IS-marked approved make. Glass of 5mm thick clear float glass conforming to IS: 2835. Factory-finished frames with 2 coats approved paint. All items to be installed plumb, level and true to line.`,

  painting: `Providing and applying paint to plastered/concrete surfaces: (i) internal walls — one coat cement primer + 2 coats premium acrylic emulsion paint of approved make and shade, minimum spreading rate 12 sqm/litre per coat, (ii) external surfaces — one coat alkali-resistant primer + 2 coats exterior-grade acrylic paint with a minimum 7-year warranty. Surface to be dry (moisture content < 6%), all cracks, holes filled with putty, and sanded smooth. Paint to be applied with brush/roller uniformly without runs or sags. Final finish to be even sheen throughout. Approved colour schedule to be obtained from Architect before commencement.`,

  plumbing: `Providing and installing complete sanitary and plumbing system including (i) CPVC hot and cold water supply lines conforming to ASTM D2846 with all fittings, valves and fixtures; (ii) SWR (Soil, Waste and Rain) PVC pipes conforming to IS: 13592 for drainage; (iii) CI / SWR pipes for underground drainage conforming to IS: 1729; (iv) all sanitary fixtures of approved make — W.C. (EWC with dual flush cistern), wash basin, bath tub/shower, kitchen sink with CP fittings. Water supply and drainage systems to be tested hydraulically at 1.5 times working pressure for 1 hour before closing up.`,

  electrical: `Providing and installing complete electrical installation conforming to IE Rules 1956, NBC 2016 Part 8, and IS: 732 including (i) LT panel / distribution board with MCCB/MCB of appropriate rating; (ii) PVC insulated copper conductor wires in ISI-marked rigid PVC conduit recessed in walls/ceiling; (iii) modular switches and sockets of approved make; (iv) earthing with GI pipe earthing system conforming to IS: 3043; (v) lightning protection as per IS: 2309. All wiring to be of adequate size as per current-carrying capacity. Load calculation, single-line diagram and layout plan to be submitted and approved before commencement.`,
};

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function SpecWriter() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set(['masonry']));
  const [activePreview, setActivePreview] = useState('masonry');
  const [copiedKey, setCopiedKey] = useState(null);
  const [search, setSearch] = useState('');
  const [exportSuccess, setExportSuccess] = useState(false);

  const filteredSpecs = Object.entries(specDatabase).filter(([key, val]) =>
    val.title.toLowerCase().includes(search.toLowerCase()) ||
    val.tag.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (key) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(key)) { next.delete(key); }
      else { next.add(key); }
      return next;
    });
    setActivePreview(key);
  };

  const handleCopy = (key) => {
    navigator.clipboard.writeText(specTexts[key]);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleExportAll = () => {
    import('html2pdf.js').then(({ default: html2pdf }) => {
      const element = document.getElementById('spec-export-zone');
      html2pdf().set({
        margin: 18,
        filename: `ArchAI_Specifications_${Date.now()}.pdf`,
        html2canvas: { scale: 2, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
      }).from(element).save();
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 3000);
    });
  };

  const handleCopyAll = () => {
    const allText = Array.from(selected)
      .map(key => `${specDatabase[key].title}\n${'─'.repeat(50)}\n${specTexts[key]}`)
      .join('\n\n');
    navigator.clipboard.writeText(allText);
    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2000);
  };

  const tags = [...new Set(Object.values(specDatabase).map(v => v.tag))];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(139,92,246,0.07)', top: -100, right: -50 }} />
      <FloatingOrb style={{ width: 300, height: 300, background: 'rgba(245,158,11,0.05)', bottom: 0, left: 0 }} />
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />

      {/* Header */}
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate('/')}>← Home</button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📝</div>
          <h1 style={{ color: 'var(--purple)', fontSize: 18, margin: 0 }}>Specification Writer</h1>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
          {selected.size > 0 && (
            <>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.size} selected</span>
              <button onClick={handleCopyAll} className="btn-ghost" style={{ fontSize: 12 }}>📋 Copy All</button>
              <button onClick={handleExportAll} className="btn-ghost" style={{ fontSize: 12, borderColor: exportSuccess ? 'rgba(34,197,94,0.4)' : undefined, color: exportSuccess ? '#22c55e' : undefined }}>
                {exportSuccess ? '✓ Exported!' : '📄 Export PDF'}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Hidden export zone */}
      <div id="spec-export-zone" style={{ position: 'absolute', left: '-9999px', background: '#fff', color: '#1a1a1a', padding: 24, fontFamily: 'serif' }}>
        <h1 style={{ marginBottom: 8, color: '#1a1a1a' }}>Technical Specifications</h1>
        <p style={{ marginBottom: 24, color: '#666', fontSize: 13 }}>Generated by ArchAI · {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        {Array.from(selected).map(key => (
          <div key={key} style={{ marginBottom: 28, pageBreakInside: 'avoid' }}>
            <h2 style={{ color: '#1a1a1a', borderBottom: '2px solid #1a1a1a', paddingBottom: 8, marginBottom: 12 }}>{specDatabase[key].title}</h2>
            <p style={{ lineHeight: 1.7, color: '#333' }}>{specTexts[key]}</p>
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 24, alignItems: 'start' }}>

          {/* LEFT — Selector */}
          <div className="animate-fadeInUp">
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 20, overflow: 'hidden' }}>
              {/* Search */}
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-default)' }}>
                <input
                  className="input-field"
                  placeholder="🔍 Search specifications..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ fontSize: 13 }}
                />
              </div>

              {/* Tags */}
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-default)', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {tags.map(tag => (
                  <span key={tag} style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-default)', color: 'var(--text-muted)', cursor: 'pointer' }}
                    onClick={() => setSearch(tag)}
                  >{tag}</span>
                ))}
              </div>

              {/* Spec list */}
              <div style={{ padding: '8px' }}>
                {filteredSpecs.map(([key, val]) => {
                  const isSelected = selected.has(key);
                  const isActive = activePreview === key;
                  return (
                    <div
                      key={key}
                      onClick={() => { toggleSelect(key); setActivePreview(key); }}
                      style={{
                        padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4,
                        border: `1px solid ${isSelected ? val.color + '40' : 'transparent'}`,
                        background: isActive ? val.color + '0a' : isSelected ? val.color + '06' : 'transparent',
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                      onMouseLeave={e => { if (!isActive && !isSelected) e.currentTarget.style.background = 'transparent'; else if (!isActive && isSelected) e.currentTarget.style.background = val.color + '06'; }}
                    >
                      <span style={{ fontSize: 20 }}>{val.icon}</span>
                      <div style={{ flex: 1, overflow: 'hidden' }}>
                        <div style={{ fontSize: 13, fontWeight: isSelected ? 600 : 400, color: isSelected ? val.color : 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {val.title}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{val.tag}</div>
                      </div>
                      <div style={{
                        width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                        border: `2px solid ${isSelected ? val.color : 'var(--border-default)'}`,
                        background: isSelected ? val.color : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, color: '#0a0d14', transition: 'all 0.15s',
                      }}>
                        {isSelected && '✓'}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer */}
              {selected.size > 0 && (
                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border-default)', background: 'rgba(139,92,246,0.05)' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                    {selected.size} spec{selected.size > 1 ? 's' : ''} selected · Click items to toggle
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Preview */}
          <div className="animate-fadeInUp delay-1">
            {activePreview && (
              <div className="animate-scaleIn" style={{ background: 'var(--bg-card)', border: `1px solid ${specDatabase[activePreview].color}30`, borderRadius: 20, overflow: 'hidden' }}>
                {/* Preview header */}
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: specDatabase[activePreview].color + '08' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: specDatabase[activePreview].color + '18', border: `1px solid ${specDatabase[activePreview].color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                      {specDatabase[activePreview].icon}
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>{specDatabase[activePreview].title}</div>
                      <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: specDatabase[activePreview].color + '18', color: specDatabase[activePreview].color, border: `1px solid ${specDatabase[activePreview].color}30` }}>
                        {specDatabase[activePreview].tag}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(activePreview)}
                    style={{
                      padding: '8px 16px', borderRadius: 8, border: `1px solid ${copiedKey === activePreview ? 'rgba(34,197,94,0.4)' : 'var(--border-default)'}`,
                      background: copiedKey === activePreview ? 'rgba(34,197,94,0.1)' : 'rgba(255,255,255,0.04)',
                      color: copiedKey === activePreview ? '#22c55e' : 'var(--text-secondary)',
                      cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-body)',
                      transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
                    }}
                  >
                    {copiedKey === activePreview ? '✓ Copied!' : '📋 Copy Text'}
                  </button>
                </div>

                {/* Spec text */}
                <div style={{ padding: '28px' }}>
                  <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0, fontFamily: 'Georgia, serif' }}>
                    {specTexts[activePreview]}
                  </p>
                </div>

                {/* IS Code reference */}
                <div style={{ padding: '16px 28px', borderTop: '1px solid var(--border-default)', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>📚 Compliant with NBC 2016, relevant IS Codes and Indian Standards</span>
                </div>
              </div>
            )}

            {/* Multi-spec summary */}
            {selected.size > 1 && (
              <div style={{ marginTop: 16, background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 16, padding: '20px 24px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 12, color: 'var(--purple)' }}>📦 Selected Specifications ({selected.size})</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {Array.from(selected).map(key => (
                    <span key={key} style={{ fontSize: 12, padding: '4px 12px', borderRadius: 20, background: specDatabase[key].color + '15', color: specDatabase[key].color, border: `1px solid ${specDatabase[key].color}30` }}>
                      {specDatabase[key].icon} {specDatabase[key].title}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
                  <button onClick={handleCopyAll} className="btn-ghost" style={{ fontSize: 13 }}>📋 Copy All Text</button>
                  <button onClick={handleExportAll} className="btn-primary" style={{ fontSize: 13, padding: '9px 20px' }}>📄 Export as PDF</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpecWriter;