import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Register() {
  const [form, setForm]       = useState({ prenom: '', nom: '', email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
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
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80"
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
              <em>Rejoignez<br />la communauté.</em>
            </p>
          </div>
        </div>

        {/* Right — Form */}
        <div className="auth-form-side">
          <div className="auth-form-wrap">
            <div className="auth-form-header">
              <h1 className="auth-title">Créer un compte</h1>
              <p className="auth-subtitle">Rejoignez SB Outlet dès aujourd'hui</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="prenom">Prénom</label>
                  <input
                    id="prenom"
                    type="text"
                    className="input-field"
                    placeholder="Votre prénom"
                    value={form.prenom}
                    onChange={e => setForm({ ...form, prenom: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="nom">Nom</label>
                  <input
                    id="nom"
                    type="text"
                    className="input-field"
                    placeholder="Votre nom"
                    value={form.nom}
                    onChange={e => setForm({ ...form, nom: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-email">Adresse email</label>
                <input
                  id="reg-email"
                  type="email"
                  className="input-field"
                  placeholder="vous@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-password">Mot de passe</label>
                <div className="input-wrap">
                  <input
                    id="reg-password"
                    type={showPwd ? 'text' : 'password'}
                    className="input-field"
                    placeholder="Min. 8 caractères"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    className="pwd-toggle"
                    onClick={() => setShowPwd(v => !v)}
                  >
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              <p className="auth-terms">
                En créant un compte, vous acceptez nos{' '}
                <Link to="/terms">Conditions d'utilisation</Link> et notre{' '}
                <Link to="/privacy">Politique de confidentialité</Link>.
              </p>

              <button
                type="submit"
                className={`btn btn-primary auth-submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? <span className="spinner" /> : <>Créer mon compte <ArrowRight size={14} /></>}
              </button>
            </form>

            <p className="auth-switch">
              Déjà un compte ?{' '}
              <Link to="/login" className="auth-switch-link">Se connecter</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
