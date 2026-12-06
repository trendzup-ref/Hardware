import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import ButtonLabel from '../components/ButtonLabel';

const initialForm = { name: '', email: '', company: '', phone: '', password: '', confirmPassword: '' };

export default function Register() {
  const [formData, setFormData] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const { name, email, company, phone, password } = formData;
      const accountDetails = { name, email, company, phone, password };
      await register(accountDetails);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(requestError.message || 'We could not create your account. Please try again.');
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
            <h2>Start your next<br />great build.</h2>
            <p>Create an account and keep all your favorites close.</p>
          </div>
        </aside>
        <section className="auth-panel">
          <p className="eyebrow">Join the community</p>
          <h1 className="auth-title">Create account</h1>
          <p className="auth-description">A few details and you’re ready to find your next favorite part.</p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <label htmlFor="register-name">Full name</label>
              <div className="auth-input-wrap">
                <User size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  maxLength={50}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="register-email">Email address</label>
              <div className="auth-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-email"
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
              <label htmlFor="register-company">Company <span className="optional-label">(optional)</span></label>
              <div className="auth-input-wrap">
                <Building2 size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-company"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  maxLength={100}
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company"
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="register-phone">Phone <span className="optional-label">(optional)</span></label>
              <div className="auth-input-wrap">
                <Phone size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  maxLength={20}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>
            </div>
            <div className="auth-field">
              <label htmlFor="register-password">Password</label>
              <div className="auth-input-wrap">
                <Lock size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  autoComplete="new-password"
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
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
            <div className="auth-field">
              <label htmlFor="register-confirm-password">Confirm password</label>
              <div className="auth-input-wrap">
                <Lock size={17} aria-hidden="true" />
                <input
                  className="auth-input"
                  id="register-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  autoComplete="new-password"
                  minLength={8}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Enter your password again"
                  required
                />
              </div>
            </div>
            <button className="lime-button auth-submit" type="submit" disabled={loading}>
              <ButtonLabel>{loading ? 'Creating account…' : 'Create account'}</ButtonLabel> {!loading && <ArrowRight size={16} />}
            </button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
          <p className="auth-note">Your details are stored securely and never shared with other builders.</p>
        </section>
      </div>
    </main>
  );
}
