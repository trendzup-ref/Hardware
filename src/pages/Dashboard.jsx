import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, LogOut, Mail, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import ButtonLabel from '../components/ButtonLabel';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
      navigate('/', { replace: true });
    } catch (logoutError) {
      setError(logoutError.message);
    }
  };

  return (
    <main className="dashboard-page">
      <p className="eyebrow">Your Hardware account</p>
      <h1 className="section-title">Welcome, {user?.name || 'builder'}.</h1>
      <p className="section-copy">Your account is ready. Keep exploring and find the parts for your next build.</p>
      <section className="dashboard-card">
        <p><Mail size={17} /> {user?.email}</p>
        {user?.company && <p><ShoppingBag size={17} /> {user.company}</p>}
        <Link className="lime-button" to="/#products"><ButtonLabel>Browse components</ButtonLabel> <ArrowRight size={15} /></Link>
      </section>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="outline-button" type="button" onClick={handleLogout} style={{ marginTop: 18 }}>
        <LogOut size={15} /> <ButtonLabel>Sign out</ButtonLabel>
      </button>
    </main>
  );
}
