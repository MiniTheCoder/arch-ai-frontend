import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const FREE_FEATURES  = [
  '✅ 1 Month Free Trial',
  '✅ Bylaw Checker (10 checks/month)',
  '✅ AI Chatbot (50 messages/month)',
  '✅ Cost Estimator (unlimited)',
  '✅ Spec Writer (unlimited)',
  '❌ Saved Projects',
  '❌ AI Chat Memory',
  '❌ Sheet Checker',
  '❌ Portfolio Generator',
  '❌ Submission Toolkit',
  '❌ PDF Export Reports',
  '❌ Priority support',
];

const PRO_FEATURES = [
  '✅ Everything in Free',
  '✅ Unlimited Bylaw Checks',
  '✅ Unlimited AI Chat',
  '✅ Saved Projects & History',
  '✅ AI Chat Memory (Project-aware)',
  '✅ Sheet Checker (Gemini Vision)',
  '✅ Portfolio Generator',
  '✅ Submission Toolkit',
  '✅ Full PDF Export Reports',
  '✅ Priority support',
  '✅ Early access to new features',
  '✅ Smart AI Suggestions',
];

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function Pricing() {
  const navigate = useNavigate();
  const { currentUser, userProfile } = useAuth();
  const isPro = userProfile?.plan === 'pro';

  const handleUpgrade = () => {
    // Razorpay integration will go here
    alert('🚀 Payment system coming soon! You will be notified when Pro launches.');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', color: 'var(--text-primary)', position: 'relative', overflow: 'hidden' }}>
      <FloatingOrb style={{ width: 500, height: 500, background: 'rgba(245,158,11,0.06)', top: -150, right: -100 }} />
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(139,92,246,0.05)', bottom: -100, left: -100 }} />
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />

      {/* Nav */}
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate(currentUser ? '/dashboard' : '/')}>
          ← {currentUser ? 'Dashboard' : 'Home'}
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18 }}>
            Arch<span style={{ color: 'var(--accent-gold)' }}>AI</span>
          </span>
          <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>Pricing</span>
        </div>
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, margin: '0 auto', padding: '60px 24px' }}>

        {/* Hero */}
        <div className="animate-fadeInUp" style={{ textAlign: 'center', marginBottom: 60 }}>
          <span className="badge badge-gold" style={{ fontSize: 13, marginBottom: 20, display: 'inline-block' }}>
            Simple, Student-Friendly Pricing
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1px', marginBottom: 16 }}>
            Start free.<br />
            <span style={{ color: 'var(--accent-gold)' }}>Upgrade when ready.</span>
          </h1>
          <p style={{ fontSize: 17, color: 'var(--text-secondary)', maxWidth: 460, margin: '0 auto' }}>
            Full access for 1 month — no credit card required. Upgrade to Pro for ₹499/month.
          </p>
        </div>

        {/* Cards */}
        <div className="animate-fadeInUp delay-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 24, alignItems: 'start' }}>

          {/* Free Card */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 24, padding: '36px 32px' }}>
            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Free Trial</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800 }}>₹0</span>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/month</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>1 month free, then limited free tier</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
              {FREE_FEATURES.map(f => (
                <div key={f} style={{ fontSize: 14, color: f.startsWith('❌') ? 'var(--text-muted)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  {f}
                </div>
              ))}
            </div>

            {currentUser ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-ghost"
                style={{ width: '100%', textAlign: 'center', justifyContent: 'center', padding: '13px' }}
              >
                {isPro ? 'Your current plan expired' : '✓ Your current plan'}
              </button>
            ) : (
              <Link to="/signup" style={{ textDecoration: 'none', display: 'block' }}>
                <button className="btn-ghost" style={{ width: '100%', textAlign: 'center', padding: '13px' }}>
                  Get Started Free
                </button>
              </Link>
            )}
          </div>

          {/* Pro Card */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(217,119,6,0.04))',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 24, padding: '36px 32px',
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(245,158,11,0.1)',
          }}>
            {/* Popular badge */}
            <div style={{
              position: 'absolute', top: 24, right: 24,
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              color: '#0a0d14', fontSize: 11, fontWeight: 800,
              padding: '4px 12px', borderRadius: 20, letterSpacing: '0.5px',
            }}>MOST POPULAR</div>

            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 13, color: 'var(--accent-gold)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pro Plan</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800, color: 'var(--accent-gold)' }}>₹499</span>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/month</span>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Billed monthly · Cancel anytime</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
              {PRO_FEATURES.map(f => (
                <div key={f} style={{ fontSize: 14, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  {f}
                </div>
              ))}
            </div>

            {isPro ? (
              <button className="btn-primary" disabled style={{ width: '100%', justifyContent: 'center', opacity: 0.7 }}>
                ✓ You're on Pro
              </button>
            ) : (
              <button onClick={handleUpgrade} className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16 }}>
                ⚡ Upgrade to Pro
              </button>
            )}

            <p style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--text-muted)' }}>
              Razorpay · Secure payment · Cancel anytime
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="animate-fadeInUp delay-2" style={{ marginTop: 64, textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 32 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, textAlign: 'left' }}>
            {[
              { q: 'Do I need a credit card for the free trial?', a: 'No! Sign up with just your email or Google account. No payment needed.' },
              { q: 'What happens after 1 month?', a: 'Your account moves to the limited free tier. Upgrade to Pro to keep all features.' },
              { q: 'Can I cancel anytime?', a: 'Yes, cancel your Pro subscription anytime from your profile page.' },
              { q: 'Is this built for Indian architecture?', a: 'Yes! All bylaws, costs, and specs are based on NBC 2016 + Indian municipal standards.' },
            ].map(item => (
              <div key={item.q} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 16, padding: '20px 24px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, marginBottom: 10, color: 'var(--text-primary)' }}>{item.q}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
