import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useCart } from '../context/AppContext';
import { useWishlist } from '../context/AppContext';
import './ProductCard.css';

export default function ProductCard({ product, delay = 0 }) {
  const { addItem } = useCart();
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <article
      className="product-card animate-fade-in"
      style={{ animationDelay: `${delay}ms`, opacity: 0 }}
    >
      <Link to={`/product/${product.slug}`} className="card-image-wrap">
        <img
          src={product.images[0]}
          alt={product.name}
          className="card-image"
          loading="lazy"
        />
        {/* Hover second image */}
        <img
          src={product.images[1] || product.images[0]}
          alt={product.name}
          className="card-image-hover"
          loading="lazy"
        />

        {/* Badges */}
        <div className="card-badges">
          {product.isNew && <span className="badge badge-new">Nouveau</span>}
          {product.isSold && <span className="badge badge-sold">Vendu</span>}
          {!product.isNew && !product.isSold && (
            <span className="badge badge-vintage">{product.era}</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          className={`card-wishlist ${wishlisted ? 'active' : ''}`}
          onClick={e => {
            e.preventDefault();
            e.stopPropagation();
            toggle(product);
          }}
          aria-label="Ajouter aux favoris"
        >
          <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick add overlay */}
        {!product.isSold && (
          <div className="card-overlay">
            <button
              className="btn btn-dark card-add-btn"
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                addItem(product);
              }}
            >
              Ajouter au panier
            </button>
          </div>
        )}

        {product.isSold && (
          <div className="card-sold-overlay">
            <span>Vendu</span>
          </div>
        )}
      </Link>

      <div className="card-info">
        <div className="card-meta">
          <span className="card-brand">{product.brand}</span>
          <span className="card-size">{product.size}</span>
        </div>
        <Link to={`/product/${product.slug}`} className="card-name">{product.name}</Link>
        <div className="card-bottom">
          <span className="card-price">{product.price} DH</span>
          <span className="card-condition">{product.condition}</span>
        </div>
      </div>
    </article>
  );
}
