import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/AppContext';
import { useWishlist } from '../context/AppContext';
import { categories } from '../data/products';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ]       = useState('');
  const { count: cartCount }        = useCart();
  const { count: wishCount }        = useWishlist();
  const location                    = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''} ${isHome && !scrolled ? 'transparent' : ''}`}>
        <div className="navbar-container">

          {/* Left nav */}
          <nav className="navbar-left">
            <Link to="/shop" className="nav-link">Boutique</Link>
            <div className="nav-dropdown">
              <span className="nav-link">
                Catégories <ChevronDown size={13} />
              </span>
              <div className="dropdown-menu">
                {categories.filter(c => c.id !== 'all').map(cat => (
                  <Link key={cat.id} to={`/shop?cat=${cat.id}`} className="dropdown-item">
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/about" className="nav-link">À propos</Link>
          </nav>

          {/* Logo center */}
          <Link to="/" className="navbar-logo">
            <span className="logo-text">SB</span>
            <span className="logo-separator">·</span>
            <span className="logo-text-sm">Outlet</span>
          </Link>

          {/* Right icons */}
          <div className="navbar-right">
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(s => !s)}
              aria-label="Recherche"
            >
              <Search size={18} />
            </button>

            <Link to="/wishlist" className="icon-btn" aria-label="Favoris">
              <Heart size={18} />
              {wishCount > 0 && <span className="badge-count">{wishCount}</span>}
            </Link>

            <Link to="/cart" className="icon-btn" aria-label="Panier">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>

            <Link to="/admin" className="btn btn-ghost nav-auth-btn text-sm ls-wide" style={{ color: 'var(--color-terracotta)' }}>
              Admin
            </Link>
            <Link to="/login" className="btn btn-ghost nav-auth-btn text-sm ls-wide">
              Connexion
            </Link>

            <button
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="search-bar">
            <div className="search-inner">
              <Search size={16} className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Rechercher une pièce..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                autoFocus
              />
              <button className="icon-btn" onClick={() => setSearchOpen(false)}>
                <X size={16} />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Sidebar */}
      <div className={`mobile-overlay ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(false)} />
      <nav className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <span className="logo-text-mobile">SB · Outlet</span>
          <button className="icon-btn" onClick={() => setMenuOpen(false)}><X size={20} /></button>
        </div>
        <div className="mobile-nav-links">
          <Link to="/shop" className="mobile-nav-link">Boutique</Link>
          <div className="mobile-divider" />
          {categories.filter(c => c.id !== 'all').map(cat => (
            <Link key={cat.id} to={`/shop?cat=${cat.id}`} className="mobile-nav-link mobile-sub-link">
              {cat.label}
            </Link>
          ))}
          <div className="mobile-divider" />
          <Link to="/wishlist" className="mobile-nav-link">
            Favoris {wishCount > 0 && <span className="mobile-badge">{wishCount}</span>}
          </Link>
          <Link to="/cart" className="mobile-nav-link">
            Panier {cartCount > 0 && <span className="mobile-badge">{cartCount}</span>}
          </Link>
          <Link to="/login" className="mobile-nav-link">Connexion</Link>
        </div>
      </nav>
    </>
  );
}
