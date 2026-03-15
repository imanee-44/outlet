import { Link } from 'react-router-dom';
import { Instagram, Mail, ArrowRight } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      {/* Newsletter Band */}
      <div className="footer-newsletter">
        <div className="container">
          <div className="newsletter-inner">
            <div className="newsletter-text">
              <h3>Rejoignez la communauté</h3>
              <p>Soyez la première informée des nouvelles pièces et des offres exclusives.</p>
            </div>
            <form className="newsletter-form" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                className="input-field newsletter-input"
                placeholder="Votre adresse email"
              />
              <button type="submit" className="btn btn-dark">
                S'inscrire <ArrowRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <span>SB</span>
                <span className="footer-logo-sep">·</span>
                <span className="footer-logo-sm">Outlet</span>
              </div>
              <p className="footer-tagline">
                Pièces authentiques & vintage — <br />
                <em>une seule dans chaque collection.</em>
              </p>
              <div className="footer-social">
                <a href="https://instagram.com" target="_blank" rel="noopener" className="social-link" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href="mailto:contact@sboutlet.fr" className="social-link" aria-label="Email">
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div className="footer-col">
              <h5 className="footer-col-title">Boutique</h5>
              <ul className="footer-links">
                <li><Link to="/shop">Toutes les pièces</Link></li>
                <li><Link to="/shop?cat=robes">Robes</Link></li>
                <li><Link to="/shop?cat=manteaux">Manteaux</Link></li>
                <li><Link to="/shop?cat=hauts">Hauts</Link></li>
                <li><Link to="/shop?cat=accessoires">Accessoires</Link></li>
              </ul>
            </div>

            {/* Info */}
            <div className="footer-col">
              <h5 className="footer-col-title">Informations</h5>
              <ul className="footer-links">
                <li><Link to="/about">Notre histoire</Link></li>
                <li><Link to="/faq">Livraison & retours</Link></li>
                <li><Link to="/faq">Questions fréquentes</Link></li>
                <li><Link to="/contact">Nous contacter</Link></li>
              </ul>
            </div>

            {/* Trust */}
            <div className="footer-col">
              <h5 className="footer-col-title">Nos engagements</h5>
              <ul className="footer-trust">
                <li>
                  <span className="trust-dot" />
                  Pièce unique par article
                </li>
                <li>
                  <span className="trust-dot" />
                  Authenticité garantie
                </li>
                <li>
                  <span className="trust-dot" />
                  Mode durable & responsable
                </li>
                <li>
                  <span className="trust-dot" />
                  Livraison soignée
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              © {new Date().getFullYear()} SB Outlet — Tous droits réservés
            </p>
            <div className="footer-legal">
              <Link to="/privacy">Confidentialité</Link>
              <Link to="/terms">CGV</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
