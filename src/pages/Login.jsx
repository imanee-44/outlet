import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Login() {
  const [form, setForm]         = useState({ email: '', password: '' });
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <main className="auth-page">
      <div className="auth-split">

        {/* Left — Visual */}
        <div className="auth-visual">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80"
            alt="SB Outlet"
            className="auth-img"
          />
          <div className="auth-visual-overlay" />
          <div className="auth-visual-content">
            <div className="auth-logo">
              <span className="logo-text">SB</span>
              <span className="logo-separator">·</span>
              <span className="logo-text-sm">Outlet</span>
            </div>
            <p className="auth-tagline">
              <em>Pièces uniques,<br />histoires infinies.</em>
            </p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="auth-form-side">
          <div className="auth-form-wrap">
            <div className="auth-form-header">
              <h1 className="auth-title">Connexion</h1>
              <p className="auth-subtitle">Bienvenue sur SB Outlet</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="email">Adresse email</label>
                <input
                  id="email"
                  type="email"
                  className="input-field"
                  placeholder="vous@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <div className="label-row">
                  <label className="form-label" htmlFor="password">Mot de passe</label>
                  <Link to="/forgot-password" className="forgot-link">Mot de passe oublié ?</Link>
                </div>
                <div className="input-wrap">
                  <input
                    id="password"
                    type={showPwd ? 'text' : 'password'}
                    className="input-field"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="pwd-toggle"
                    onClick={() => setShowPwd(v => !v)}
                    aria-label="Afficher le mot de passe"
                  >
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className={`btn btn-primary auth-submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <span className="spinner" />
                ) : (
                  <>Se connecter <ArrowRight size={14} /></>
                )}
              </button>
            </form>

            <p className="auth-switch">
              Pas encore de compte ?{' '}
              <Link to="/register" className="auth-switch-link">Créer un compte</Link>
            </p>

            {/* Divider */}
            <div className="auth-divider">
              <span />
              <small>ou</small>
              <span />
            </div>

            <button className="btn btn-secondary social-btn">
              Continuer avec Google
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
