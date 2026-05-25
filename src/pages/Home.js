import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';

const tools = [
  {
    id: 'bylaw',
    path: '/bylaw',
    icon: '⚖️',
    title: 'Bylaw Checker',
    subtitle: 'NBC Compliance AI',
    description: 'Get instant FAR, setbacks, coverage & height limits for any Indian city. Powered by AI trained on NBC regulations.',
    tags: ['NBC 2016', 'All Cities', 'Instant'],
    color: '#22c55e',
    glow: 'rgba(34,197,94,0.15)',
    border: 'rgba(34,197,94,0.3)',
  },
  {
    id: 'chatbot',
    path: '/chat',
    icon: '🏛️',
    title: 'ArchAI Assistant',
    subtitle: 'Architecture Chatbot',
    description: 'Your AI design mentor. Ask anything about materials, codes, structural systems, or design principles.',
    tags: ['Chat History', 'PDF Export', 'Context-Aware'],
    color: '#3b82f6',
    glow: 'rgba(59,130,246,0.15)',
    border: 'rgba(59,130,246,0.3)',
  },
  {
    id: 'cost',
    path: '/cost',
    icon: '💰',
    title: 'Cost Estimator',
    subtitle: 'Project Budget AI',
    description: 'Estimate full project costs with material-wise breakdown. Supports Standard, Premium & Luxury construction grades.',
    tags: ['INR Based', 'Phase-wise', 'Breakdown'],
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.15)',
    border: 'rgba(245,158,11,0.3)',
  },
  {
    id: 'spec',
    path: '/spec',
    icon: '📝',
    title: 'Spec Writer',
    subtitle: 'BOQ Specification Tool',
    description: 'Generate IS-code compliant specification text for BOQs, tenders & project reports in seconds.',
    tags: ['NBC Compliant', 'IS Codes', 'Copy & Export'],
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.15)',
    border: 'rgba(139,92,246,0.3)',
  },
];

const stats = [
  { value: '4', label: 'AI Tools' },
  { value: '50+', label: 'Indian Cities' },
  { value: 'NBC', label: 'Compliant' },
  { value: '∞', label: 'Free to Use' },
];

function FloatingOrb({ style }) {
  return (
    <div style={{
      position: 'absolute',
      borderRadius: '50%',
      filter: 'blur(80px)',
      pointerEvents: 'none',
      ...style
    }} />
  );
}

function Home() {
  const navigate = useNavigate();
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;
    cards.forEach((card) => {
      if (!card) return;
      const handleMouseMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      };
      card.addEventListener('mousemove', handleMouseMove);
      return () => card.removeEventListener('mousemove', handleMouseMove);
    });
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background Orbs */}
      <FloatingOrb style={{ width: 600, height: 600, background: 'rgba(245,158,11,0.06)', top: -200, right: -100 }} />
      <FloatingOrb style={{ width: 500, height: 500, background: 'rgba(59,130,246,0.05)', bottom: -100, left: -100 }} />
      <FloatingOrb style={{ width: 300, height: 300, background: 'rgba(139,92,246,0.06)', top: '40%', left: '50%' }} />

      {/* Blueprint Grid Background */}
      <div className="blueprint-grid" style={{
        position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none'
      }} />

      {/* Navbar */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '64px',
        background: 'rgba(8,11,18,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-default)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 800, color: '#0a0d14',
            fontFamily: 'var(--font-display)',
            boxShadow: '0 0 16px rgba(245,158,11,0.4)',
          }}>A</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--text-primary)', letterSpacing: '-0.3px' }}>
            Arch<span style={{ color: 'var(--accent-gold)' }}>AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <span className="badge badge-gold">🇮🇳 India-focused</span>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: 12 }}>
            Beta v1.0
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center',
        padding: '80px 24px 56px',
      }}>
        <div className="animate-fadeInUp" style={{ marginBottom: 20 }}>
          <span className="badge badge-gold" style={{ fontSize: 13, padding: '6px 18px' }}>
            ✦ Built for Architecture Students
          </span>
        </div>

        <h1 className="animate-fadeInUp delay-1" style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(42px, 7vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.05,
          marginBottom: 24,
          letterSpacing: '-2px',
          background: 'linear-gradient(135deg, #fff 30%, #94a3b8 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Your AI Studio<br />
          <span style={{
            background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>for Architecture</span>
        </h1>

        <p className="animate-fadeInUp delay-2" style={{
          fontSize: 18, color: 'var(--text-secondary)',
          maxWidth: 520, margin: '0 auto 48px',
          lineHeight: 1.7,
        }}>
          Stop drowning in regulations and manual work. Let AI handle bylaws,
          specs, costs, and design questions — so you can focus on creating.
        </p>

        {/* Stats Row */}
        <div className="animate-fadeInUp delay-3" style={{
          display: 'flex', justifyContent: 'center', gap: 40,
          flexWrap: 'wrap', marginBottom: 0,
        }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: 'var(--accent-gold)' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, letterSpacing: '0.5px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tool Cards Grid */}
      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: 1000, margin: '0 auto',
        padding: '0 24px 80px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
        gap: 20,
      }}>
        {tools.map((tool, i) => (
          <div
            key={tool.id}
            ref={el => cardsRef.current[i] = el}
            className={`animate-fadeInUp delay-${i + 1}`}
            onClick={() => navigate(tool.path)}
            style={{
              background: 'var(--bg-card)',
              border: `1px solid var(--border-default)`,
              borderRadius: 20,
              padding: '28px 32px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
              '--mouse-x': '50%',
              '--mouse-y': '50%',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = tool.border;
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = `0 16px 48px ${tool.glow}, 0 4px 16px rgba(0,0,0,0.4)`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--border-default)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Card glow bg */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              background: `radial-gradient(circle at var(--mouse-x) var(--mouse-y), ${tool.glow} 0%, transparent 60%)`,
              opacity: 0, transition: 'opacity 0.3s',
              borderRadius: 20,
              pointerEvents: 'none',
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = 1}
            />

            {/* Top row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `${tool.glow}`,
                border: `1px solid ${tool.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26,
              }}>
                {tool.icon}
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-default)',
                borderRadius: 8, padding: '4px 12px',
                fontSize: 12, color: 'var(--text-muted)',
                fontFamily: 'var(--font-body)',
              }}>
                {tool.subtitle}
              </div>
            </div>

            {/* Title + Description */}
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 22, fontWeight: 700, marginBottom: 10,
              color: 'var(--text-primary)',
            }}>
              {tool.title}
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 20 }}>
              {tool.description}
            </p>

            {/* Tags */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
              {tool.tags.map(tag => (
                <span key={tag} style={{
                  fontSize: 11, fontWeight: 600, padding: '3px 10px',
                  borderRadius: 'var(--radius-full)',
                  background: `${tool.glow}`,
                  color: tool.color,
                  border: `1px solid ${tool.border}`,
                  letterSpacing: '0.3px',
                }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              paddingTop: 16, borderTop: '1px solid var(--border-default)',
            }}>
              <span style={{ fontSize: 14, color: tool.color, fontWeight: 600, fontFamily: 'var(--font-display)' }}>
                Open Tool
              </span>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: `${tool.glow}`, border: `1px solid ${tool.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, color: tool.color,
              }}>→</div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: 'center', padding: '24px', borderTop: '1px solid var(--border-default)',
        color: 'var(--text-muted)', fontSize: 13,
        position: 'relative', zIndex: 1,
      }}>
        Made with ❤️ for Architecture Students · ArchAI Beta
      </div>
    </div>
  );
}

export default Home;