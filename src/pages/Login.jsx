import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import ButtonLabel from '../components/ButtonLabel';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(formData);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'We could not sign you in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <aside className="auth-aside" aria-label="Hardware welcome">
          <Link className="wordmark" to="/">Hardware</Link>
          <div className="auth-aside-art" aria-hidden="true"><div className="fan" /></div>
          <div className="auth-aside-copy">
            <h2>Make room for<br />better builds.</h2>
            <p>Your favorite components, all in one place.</p>
          </div>
        </aside>
        <section className="auth-panel">
          <p className="eyebrow">Welcome back</p>
          <h1 className="auth-title">Sign in</h1>
          <p className="auth-description">Pick up where you left off and get back to building.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="login-email">Email address</label>
              <div className="auth-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="login-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>
            <button className="lime-button auth-submit" type="submit" disabled={loading}>
              <ButtonLabel>{loading ? 'Signing in…' : 'Sign in'}</ButtonLabel> {!loading && <ArrowRight size={16} />}
            </button>
          </form>
          <p className="auth-switch">New to Hardware? <Link to="/register">Create an account</Link></p>
          <p className="auth-note">Your account is protected with secure, encrypted authentication.</p>
        </section>
      </div>
    </main>
  );
}
