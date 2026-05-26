import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function FloatingOrb({ style }) {
  return <div style={{ position: 'absolute', borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none', ...style }} />;
}

function Signup() {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();

  const [name, setName]               = useState('');
  const [email, setEmail]             = useState('');
  const [password, setPassword]       = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError]             = useState('');
  const [loading, setLoading]         = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = (pw) => {
    if (pw.length === 0) return null;
    if (pw.length < 6) return { level: 'weak', color: '#ef4444', label: 'Too short' };
    if (pw.length < 8) return { level: 'fair', color: '#f59e0b', label: 'Fair' };
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) return { level: 'strong', color: '#22c55e', label: 'Strong' };
    return { level: 'good', color: '#3b82f6', label: 'Good' };
  };

  const strength = passwordStrength(password);

  const friendlyError = (code) => {
    const map = {
      'auth/email-already-in-use': 'This email is already registered. Try logging in.',
      'auth/weak-password':        'Password must be at least 6 characters.',
      'auth/invalid-email':        'Please enter a valid email address.',
      'auth/network-request-failed': 'Network error. Check your connection.',
    };
    return map[code] || 'Something went wrong. Please try again.';
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError('');
    setLoading(true);
    try {
      await signup(email, password, name);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-primary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="blueprint-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none' }} />
      <FloatingOrb style={{ width: 500, height: 500, background: 'rgba(139,92,246,0.07)', top: -150, left: -100 }} />
      <FloatingOrb style={{ width: 400, height: 400, background: 'rgba(245,158,11,0.05)', bottom: -100, right: -100 }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 460 }}>

        {/* Logo */}
        <div className="animate-fadeInUp" style={{ textAlign: 'center', marginBottom: 40 }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, fontWeight: 800, color: '#0a0d14',
              fontFamily: 'var(--font-display)',
              boxShadow: '0 0 24px rgba(245,158,11,0.35)',
            }}>A</div>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: 'var(--text-primary)' }}>
              Arch<span style={{ color: 'var(--accent-gold)' }}>AI</span>
            </span>
          </Link>
          <p style={{ marginTop: 10, fontSize: 14, color: 'var(--text-muted)' }}>
            Join 1000+ architecture students
          </p>
        </div>

        {/* Card */}
        <div className="animate-fadeInUp delay-1" style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 24,
          padding: '36px 40px',
          boxShadow: '0 16px 48px rgba(0,0,0,0.4)',
        }}>
          {/* Trial badge */}
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <span className="badge badge-gold" style={{ fontSize: 12 }}>
              ✨ 1 Month Free Trial — No Credit Card
            </span>
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, marginBottom: 6, textAlign: 'center' }}>
            Create your account
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 28 }}>
            Start your free trial today
          </p>

          {/* Google Button */}
          <button
            onClick={handleGoogle}
            disabled={googleLoading || loading}
            style={{
              width: '100%', padding: '13px 16px',
              borderRadius: 12, border: '1px solid var(--border-default)',
              background: 'rgba(255,255,255,0.04)',
              color: 'var(--text-primary)', fontSize: 15, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 10, transition: 'all 0.2s', marginBottom: 20,
              fontFamily: 'var(--font-body)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            {googleLoading ? (
              <div style={{ display: 'flex', gap: 4 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent-gold)', animation: 'pulse-dot 1.2s infinite ease-in-out', animationDelay: `${i*0.2}s` }} />)}
              </div>
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 18 18">
                  <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z"/>
                  <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z"/>
                  <path fill="#FBBC05" d="M4.5 10.52a4.8 4.8 0 0 1 0-3.04V5.41H1.83a8 8 0 0 0 0 7.18l2.67-2.07z"/>
                  <path fill="#EA4335" d="M8.98 4.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 0 0 1.83 5.4L4.5 7.49a4.77 4.77 0 0 1 4.48-3.3z"/>
                </svg>
                Sign up with Google
              </>
            )}
          </button>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>or sign up with email</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 10, padding: '12px 16px', marginBottom: 20,
              color: '#ef4444', fontSize: 13,
            }}>
              ⚠️ {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSignup}>
            <div style={{ marginBottom: 16 }}>
              <label className="label">Full Name</label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label className="label">Email address</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label className="label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="Min. 6 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  autoComplete="new-password"
                  style={{ paddingRight: 44 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 16 }}
                >{showPassword ? '🙈' : '👁️'}</button>
              </div>
              {/* Strength bar */}
              {strength && (
                <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, height: 3, background: 'var(--border-default)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: strength.color, borderRadius: 2, width: strength.level === 'weak' ? '25%' : strength.level === 'fair' ? '50%' : strength.level === 'good' ? '75%' : '100%', transition: 'width 0.3s' }} />
                  </div>
                  <span style={{ fontSize: 11, color: strength.color, fontWeight: 600, minWidth: 40 }}>{strength.label}</span>
                </div>
              )}
            </div>

            <div style={{ marginBottom: 24 }}>
              <label className="label">Confirm Password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-field"
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                autoComplete="new-password"
                style={{ borderColor: confirmPassword && confirmPassword !== password ? 'rgba(239,68,68,0.5)' : confirmPassword && confirmPassword === password ? 'rgba(34,197,94,0.5)' : undefined }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading || googleLoading}
              style={{ width: '100%', justifyContent: 'center', fontSize: 15 }}
            >
              {loading ? (
                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  {[0,1,2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: '#0a0d14', animation: 'pulse-dot 1.2s infinite ease-in-out', animationDelay: `${i*0.2}s` }} />)}
                </div>
              ) : 'Create Account →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: 600 }}>
              Sign in
            </Link>
          </p>
        </div>

        <p className="animate-fadeInUp delay-2" style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          By signing up, you agree to our Terms of Service.<br />
          Your data is stored securely on Firebase.
        </p>
      </div>
    </div>
  );
}

export default Signup;
