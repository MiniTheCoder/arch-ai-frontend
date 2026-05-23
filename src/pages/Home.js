import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', padding: '40px', background: '#fafafa' }}>
      
      {/* Header Area */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <h1 style={{ fontSize: '42px', color: '#1f2937', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          🏛️ ArchAI
        </h1>
        <p style={{ fontSize: '18px', color: '#4b5563', margin: 0 }}>AI-powered tools for Architecture students & professionals</p>
      </div>

      {/* 2x2 Tool Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', maxWidth: '800px', width: '100%' }}>
        
        {/* Card 1: Bylaw Checker */}
        <div style={{ background: 'white', border: '2px solid #22c55e', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#111827', display: 'flex', alignItems: 'center', gap: '10px' }}>📋 Bylaw Checker</h2>
          <p style={{ color: '#4b5563', margin: '0 0 24px 0', flex: 1, lineHeight: '1.6' }}>Enter your plot details and get instant building bylaws, FAR, setbacks & more.</p>
          <button onClick={() => navigate('/bylaw-checker')} style={{ background: '#22c55e', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', alignSelf: 'flex-start' }}>Try Now →</button>
        </div>

        {/* Card 2: AI Chatbot */}
        <div style={{ background: 'white', border: '2px solid #3b82f6', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#111827', display: 'flex', alignItems: 'center', gap: '10px' }}>🤖 AI Chatbot</h2>
          <p style={{ color: '#4b5563', margin: '0 0 24px 0', flex: 1, lineHeight: '1.6' }}>Ask anything about architecture, building codes, materials, and design.</p>
          <button onClick={() => navigate('/chatbot')} style={{ background: '#3b82f6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', alignSelf: 'flex-start' }}>Chat Now →</button>
        </div>

        {/* Card 3: Cost Estimator */}
        <div style={{ background: 'white', border: '2px solid #f59e0b', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#111827', display: 'flex', alignItems: 'center', gap: '10px' }}>💰 Cost Estimator</h2>
          <p style={{ color: '#4b5563', margin: '0 0 24px 0', flex: 1, lineHeight: '1.6' }}>Calculate brick counts, concrete volume, and generate instant project cost breakdowns.</p>
          <button onClick={() => navigate('/cost-estimator')} style={{ background: '#f59e0b', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', alignSelf: 'flex-start' }}>Calculate →</button>
        </div>

        {/* Card 4: Specification Writer */}
        <div style={{ background: 'white', border: '2px solid #8b5cf6', borderRadius: '12px', padding: '32px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
          <h2 style={{ fontSize: '24px', margin: '0 0 16px 0', color: '#111827', display: 'flex', alignItems: 'center', gap: '10px' }}>📝 Spec Writer</h2>
          <p style={{ color: '#4b5563', margin: '0 0 24px 0', flex: 1, lineHeight: '1.6' }}>Generate NBC-compliant material specifications and BOQ templates instantly.</p>
          <button onClick={() => navigate('/spec-writer')} style={{ background: '#8b5cf6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: '600', alignSelf: 'flex-start' }}>Generate →</button>
        </div>

      </div>
    </div>
  );
}

export default Home;