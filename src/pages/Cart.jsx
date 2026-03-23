import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, Package } from 'lucide-react';
import { useCart } from '../context/AppContext';
import './Cart.css';

export default function Cart() {
  const { items, removeItem, total, clearCart } = useCart();

  return (
    <main className="cart-page" style={{ paddingTop: 'var(--navbar-height)' }}>
      <div className="container">
        <div className="page-header">
          <span className="section-tag">Mon panier</span>
          <h1 className="page-title">Votre sélection</h1>
          <div className="divider" />
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon-wrap">
              <ShoppingBag size={40} strokeWidth={1} />
            </div>
            <h2>Votre panier est vide</h2>
            <p>Vous n'avez pas encore ajouté de pièces à votre panier.</p>
            <Link to="/shop" className="btn btn-primary">
              Découvrir la boutique <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="cart-layout">

            {/* Items */}
            <div className="cart-items">
              <div className="cart-items-header">
                <span>{items.length} pièce{items.length !== 1 ? 's' : ''}</span>
                <button className="clear-btn" onClick={clearCart}>Vider le panier</button>
              </div>

              <div className="cart-list">
                {items.map(item => (
                  <div key={item.id} className="cart-item">
                    <Link to={`/product/${item.slug}`} className="cart-item-img-wrap">
                      <img src={item.images[0]} alt={item.name} className="cart-item-img" />
                    </Link>

                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <div>
                          <span className="cart-item-brand">{item.brand}</span>
                          <Link to={`/product/${item.slug}`} className="cart-item-name">
                            {item.name}
                          </Link>
                        </div>
                        <button
                          className="remove-btn"
                          onClick={() => removeItem(item.id)}
                          aria-label="Supprimer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="cart-item-meta">
                        <div className="cart-meta-tags">
                          <span className="meta-tag">Taille {item.size}</span>
                          <span className="meta-tag">{item.condition}</span>
                          <span className="meta-tag">{item.era}</span>
                        </div>
                        <div className="unique-notice">
                          <Package size={11} />
                          <span>Pièce unique</span>
                        </div>
                      </div>

                      <div className="cart-item-price">{item.price} DH</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <aside className="cart-summary">
              <h2 className="summary-title">Récapitulatif</h2>

              <div className="summary-rows">
                {items.map(item => (
                  <div key={item.id} className="summary-row">
                    <span className="summary-item-name">{item.name}</span>
                    <span>{item.price} DH</span>
                  </div>
                ))}
              </div>

              <div className="summary-divider" />

              <div className="summary-row summary-subtotal">
                <span>Sous-total</span>
                <span>{total} DH</span>
              </div>

              <div className="summary-row summary-shipping">
                <span>Livraison</span>
                <span className="shipping-free">Gratuite</span>
              </div>

              <div className="summary-divider" />

              <div className="summary-row summary-total">
                <span>Total</span>
                <span>{total} DH</span>
              </div>

              <button className="btn btn-primary checkout-btn">
                Passer commande <ArrowRight size={14} />
              </button>

              <div className="summary-trust">
                <div className="trust-note"><span className="trust-note-dot" /><span>Paiement sécurisé</span></div>
                <div className="trust-note"><span className="trust-note-dot" /><span>Livraison gratuite</span></div>
                <div className="trust-note"><span className="trust-note-dot" /><span>Retours sous 14 jours</span></div>
              </div>

              <Link to="/shop" className="continue-shopping">
                ← Continuer mes achats
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
