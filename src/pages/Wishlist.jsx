import { Link } from 'react-router-dom';
import { Heart, ArrowRight, ShoppingBag } from 'lucide-react';
import { useWishlist, useCart } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist, toggle } = useWishlist();
  const { addItem }         = useCart();
  const similar             = products.filter(p => !wishlist.some(w => w.id === p.id)).slice(0, 4);

  return (
    <main className="wishlist-page" style={{ paddingTop: 'var(--navbar-height)' }}>
      <div className="container">
        <div className="page-header">
          <span className="section-tag">Mes favoris</span>
          <h1 className="page-title">Liste de souhaits</h1>
          <div className="divider" />
        </div>

        {wishlist.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon-wrap">
              <Heart size={40} strokeWidth={1} />
            </div>
            <h2>Votre liste est vide</h2>
            <p>Ajoutez des pièces à vos favoris pour les retrouver facilement.</p>
            <Link to="/shop" className="btn btn-primary">
              Voir la boutique <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <>
            <p className="wishlist-count">
              {wishlist.length} pièce{wishlist.length !== 1 ? 's' : ''} dans votre liste
            </p>
            <div className="wishlist-grid">
              {wishlist.map((item, i) => (
                <div key={item.id} className="wishlist-card animate-fade-in" style={{ animationDelay: `${i * 80}ms`, opacity: 0 }}>
                  <div className="wl-img-wrap">
                    <Link to={`/product/${item.slug}`}>
                      <img src={item.images[0]} alt={item.name} className="wl-img" />
                    </Link>
                    <span className="badge badge-vintage wl-badge">{item.era}</span>
                  </div>
                  <div className="wl-info">
                    <span className="wl-brand">{item.brand}</span>
                    <Link to={`/product/${item.slug}`} className="wl-name">{item.name}</Link>
                    <div className="wl-bottom">
                      <span className="wl-price">{item.price} DH</span>
                      <span className="wl-size">T. {item.size}</span>
                    </div>
                    <div className="wl-actions">
                      {!item.isSold ? (
                        <button
                          className="btn btn-dark wl-add-btn"
                          onClick={() => addItem(item)}
                        >
                          <ShoppingBag size={13} />
                          Ajouter au panier
                        </button>
                      ) : (
                        <span className="wl-sold">Vendue</span>
                      )}
                      <button
                        className="btn btn-ghost wl-remove-btn"
                        onClick={() => toggle(item)}
                      >
                        <Heart size={13} fill="currentColor" />
                        Retirer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* You might also like */}
        {similar.length > 0 && (
          <section className="section">
            <div className="section-header">
              <div>
                <span className="section-tag">Suggestions</span>
                <h2 className="section-title">Vous aimerez aussi</h2>
                <div className="divider" />
              </div>
            </div>
            <div className="products-grid">
              {similar.map((p, i) => (
                <ProductCard key={p.id} product={p} delay={i * 80} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
