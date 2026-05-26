import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';

const TOOLS = [
  { id: 'bylaw', path: '/bylaw', icon: '⚖️', label: 'Bylaw Checker',    color: '#22c55e', glow: 'rgba(34,197,94,0.15)',   border: 'rgba(34,197,94,0.3)'   },
  { id: 'chat',  path: '/chat',  icon: '🏛️', label: 'AI Assistant',     color: '#3b82f6', glow: 'rgba(59,130,246,0.15)',  border: 'rgba(59,130,246,0.3)'  },
  { id: 'cost',  path: '/cost',  icon: '💰', label: 'Cost Estimator',   color: '#f59e0b', glow: 'rgba(245,158,11,0.15)',  border: 'rgba(245,158,11,0.3)'  },
  { id: 'spec',  path: '/spec',  icon: '📝', label: 'Spec Writer',      color: '#8b5cf6', glow: 'rgba(139,92,246,0.15)',  border: 'rgba(139,92,246,0.3)'  },
];

const TYPE_META = {
  bylaw: { icon: '⚖️', label: 'Bylaw Check',    color: '#22c55e' },
  chat:  { icon: '🏛️', label: 'Chat Session',   color: '#3b82f6' },
  cost:  { icon: '💰', label: 'Cost Estimate',  color: '#f59e0b' },
  spec:  { icon: '📝', label: 'Specifications', color: '#8b5cf6' },
};

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function getTrialDaysLeft(trialStartDate) {
  if (!trialStartDate) return 30;
  const start = trialStartDate.toDate ? trialStartDate.toDate() : new Date(trialStartDate);
  const diff  = 30 - Math.floor((Date.now() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

function Dashboard() {
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();
  const [projects, setProjects]   = useState([]);
  const [projLoading, setProjLoading] = useState(true);
  const [loggingOut, setLoggingOut]   = useState(false);
  const [greeting, setGreeting]       = useState('');

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting('Good morning');
    else if (h < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      try {
        const q = query(
          collection(db, 'users', currentUser.uid, 'projects'),
          orderBy('updatedAt', 'desc'),
          limit(6)
        );
        const snap = await getDocs(q);
        setProjects(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch { /* no projects yet */ }
      finally { setProjLoading(false); }
    };
    load();
  }, [currentUser]);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate('/login');
  };

  const displayName = currentUser?.displayName || userProfile?.displayName || currentUser?.email?.split('@')[0] || 'there';
  const isPro       = userProfile?.plan === 'pro';
  const daysLeft    = getTrialDaysLeft(userProfile?.trialStartDate);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <FloatingOrb style={{ width: 500, height: 500, background: 'rgba(245,158,11,0.05)', top: -150, right: -100 }} />
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(59,130,246,0.04)', bottom: -100, left: -100 }} />
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }} />

      {/* Top Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        padding: '0 40px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(8,11,18,0.9)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-default)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: '#0a0d14', fontFamily: 'var(--font-display)', boxShadow: '0 0 16px rgba(245,158,11,0.4)' }}>A</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, color: 'var(--text-primary)' }}>
            Arch<span style={{ color: 'var(--accent-gold)' }}>AI</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Plan badge */}
          {isPro ? (
            <span className="badge badge-gold">⚡ Pro Plan</span>
          ) : (
            <span className="badge" style={{ background: 'rgba(255,255,255,0.04)', color: 'var(--text-muted)', border: '1px solid var(--border-default)', fontSize: 12, padding: '4px 12px', borderRadius: 'var(--radius-full)' }}>
              🎓 Free Trial · {daysLeft}d left
            </span>
          )}

          <Link to="/pricing" style={{ textDecoration: 'none' }}>
            <button className="btn-ghost" style={{ fontSize: 13 }}>Upgrade</button>
          </Link>

          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              title="Sign out"
              style={{
                width: 36, height: 36, borderRadius: '50%',
                background: currentUser?.photoURL ? 'transparent' : 'linear-gradient(135deg, #6d28d9, #4c1d95)',
                border: '2px solid var(--border-default)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', overflow: 'hidden', padding: 0,
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-default)'}
            >
              {currentUser?.photoURL
                ? <img src={currentUser.photoURL} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: 15, color: '#fff' }}>{displayName[0]?.toUpperCase()}</span>
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 1060, margin: '0 auto', padding: '48px 24px' }}>

        {/* Header */}
        <div className="animate-fadeInUp" style={{ marginBottom: 48 }}>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 8 }}>{greeting} 👋</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, marginBottom: 12, letterSpacing: '-0.5px' }}>
            Welcome back, <span style={{ color: 'var(--accent-gold)' }}>{displayName}</span>
          </h1>

          {!isPro && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: 12, padding: '10px 18px',
            }}>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                🎓 Free trial — <strong style={{ color: 'var(--accent-gold)' }}>{daysLeft} days remaining</strong>
              </div>
              <Link to="/pricing" style={{ textDecoration: 'none' }}>
                <button className="btn-primary" style={{ fontSize: 12, padding: '6px 14px', borderRadius: 20 }}>
                  Upgrade to Pro
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Quick Access Tools */}
        <div className="animate-fadeInUp delay-1" style={{ marginBottom: 48 }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 20, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: 12 }}>
            Quick Access
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
            {TOOLS.map((tool, i) => (
              <div
                key={tool.id}
                onClick={() => navigate(tool.path)}
                className={`animate-fadeInUp delay-${i + 1}`}
                style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border-default)',
                  borderRadius: 16, padding: '20px 22px',
                  cursor: 'pointer', transition: 'all 0.25s',
                  display: 'flex', alignItems: 'center', gap: 14,
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = tool.border;
                  e.currentTarget.style.transform   = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow   = `0 8px 24px ${tool.glow}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border-default)';
                  e.currentTarget.style.transform   = 'translateY(0)';
                  e.currentTarget.style.boxShadow   = 'none';
                }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 12, background: tool.glow, border: `1px solid ${tool.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                  {tool.icon}
                </div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{tool.label}</div>
                  <div style={{ fontSize: 11, color: tool.color, fontWeight: 600 }}>Open →</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Projects */}
        <div className="animate-fadeInUp delay-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>Recent Projects</h2>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Auto-saved from your tools</span>
          </div>

          {projLoading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
              {[1,2,3].map(i => (
                <div key={i} className="skeleton" style={{ height: 96, borderRadius: 16 }} />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div style={{ background: 'var(--bg-card)', border: '1px dashed var(--border-default)', borderRadius: 20, padding: '48px 32px', textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 14, opacity: 0.3 }}>📂</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text-secondary)', marginBottom: 8 }}>No saved projects yet</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20 }}>Use any tool above — your work will be saved here automatically.</div>
              <button onClick={() => navigate('/bylaw')} className="btn-primary" style={{ fontSize: 13, padding: '10px 22px' }}>
                Start a Bylaw Check
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
              {projects.map((proj) => {
                const meta = TYPE_META[proj.type] || { icon: '📄', label: 'Project', color: 'var(--text-muted)' };
                const date = proj.updatedAt?.toDate ? proj.updatedAt.toDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Recently';
                return (
                  <div
                    key={proj.id}
                    onClick={() => navigate(`/${proj.type === 'chat' ? 'chat' : proj.type}`)}
                    style={{
                      background: 'var(--bg-card)', border: '1px solid var(--border-default)',
                      borderRadius: 16, padding: '20px 22px', cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = `${meta.color}40`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-default)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                      <span style={{ fontSize: 22 }}>{meta.icon}</span>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{date}</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {proj.title || 'Untitled Project'}
                    </div>
                    <div style={{ fontSize: 11, color: meta.color, fontWeight: 600 }}>{meta.label}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer nav */}
        <div style={{ marginTop: 48, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <button className="btn-ghost" style={{ fontSize: 13 }}>👤 My Profile</button>
          </Link>
          <Link to="/pricing" style={{ textDecoration: 'none' }}>
            <button className="btn-ghost" style={{ fontSize: 13 }}>⚡ Pricing Plans</button>
          </Link>
          <button onClick={handleLogout} disabled={loggingOut} className="btn-ghost" style={{ fontSize: 13, color: '#ef4444', borderColor: 'rgba(239,68,68,0.2)' }}>
            {loggingOut ? 'Signing out...' : '← Sign Out'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
