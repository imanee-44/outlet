import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowLeft, Ruler, Package, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { getProductBySlug, products } from '../data/products';
import { useCart, useWishlist } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { slug }                      = useParams();
  const navigate                      = useNavigate();
  const product                       = getProductBySlug(slug);
  const { addItem, items }            = useCart();
  const { toggle, isWishlisted }      = useWishlist();
  const [activeImg, setActiveImg]     = useState(0);
  const [addedMsg, setAddedMsg]       = useState(false);
  const [openMeasure, setOpenMeasure] = useState(true);

  if (!product) {
    return (
      <main className="not-found-page" style={{ paddingTop: 'var(--navbar-height)' }}>
        <div className="container text-center" style={{ padding: '6rem 0' }}>
          <h2>Pièce introuvable</h2>
          <p style={{ marginTop: '1rem', color: 'var(--color-text-muted)' }}>
            Cette pièce n'existe pas ou a déjà été vendue.
          </p>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '2rem' }}>
            Retourner à la boutique
          </Link>
        </div>
      </main>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const inCart     = items.some(i => i.id === product.id);

  const handleAddToCart = () => {
    if (!product.isSold) {
      addItem(product);
      setAddedMsg(true);
      setTimeout(() => setAddedMsg(false), 3000);
    }
  };

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="product-page" style={{ paddingTop: 'var(--navbar-height)' }}>
      <div className="container">

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <button onClick={() => navigate(-1)} className="breadcrumb-back">
            <ArrowLeft size={15} />
            Retour
          </button>
          <span className="breadcrumb-sep">/</span>
          <Link to="/shop">Boutique</Link>
          <span className="breadcrumb-sep">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </nav>

        {/* Main layout */}
        <div className="product-layout">

          {/* ── GALLERY ── */}
          <div className="product-gallery">
            {/* Thumbnails */}
            <div className="gallery-thumbs">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`thumb ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt={`Vue ${i + 1}`} />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="gallery-main">
              <img
                src={product.images[activeImg]}
                alt={product.name}
                className="gallery-main-img"
                key={activeImg}
              />

              {/* Badges */}
              <div className="gallery-badges">
                {product.isNew && <span className="badge badge-new">Nouveau</span>}
                {product.isSold && <span className="badge badge-sold">Vendu</span>}
                <span className="badge badge-vintage">{product.era}</span>
              </div>

              {/* Unique piece tag */}
              <div className="unique-tag">
                <Package size={12} />
                <span>Pièce unique</span>
              </div>
            </div>
          </div>

          {/* ── INFO ── */}
          <div className="product-info">
            <div className="product-info-top">
              <span className="brand-label">{product.brand}</span>
              <button
                className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
                onClick={() => toggle(product)}
                aria-label="Ajouter aux favoris"
              >
                <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Retiré des favoris' : 'Ajouter aux favoris'}
              </button>
            </div>

            <h1 className="product-title">{product.name}</h1>

            <div className="product-price-row">
              <span className="product-price">{product.price} DH</span>
              <span className="product-condition-badge">
                {product.condition}
              </span>
            </div>

            <div className="divider" />

            {/* Tags */}
            <div className="product-tags">
              <div className="product-tag">
                <Tag size={13} className="tag-icon" />
                <span className="tag-label">Couleur</span>
                <span className="tag-value">{product.color}</span>
              </div>
              <div className="product-tag">
                <Ruler size={13} className="tag-icon" />
                <span className="tag-label">Taille</span>
                <span className="tag-value">{product.size}</span>
              </div>
              <div className="product-tag">
                <Package size={13} className="tag-icon" />
                <span className="tag-label">Matière</span>
                <span className="tag-value">{product.material}</span>
              </div>
            </div>

            {/* Description */}
            <div className="product-description">
              <p>{product.description}</p>
            </div>

            {/* Measurements */}
            {Object.keys(product.measurements).length > 0 && (
              <div className="measurements-section">
                <button
                  className="measurements-toggle"
                  onClick={() => setOpenMeasure(o => !o)}
                >
                  <span>Mensurations</span>
                  {openMeasure ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {openMeasure && (
                  <div className="measurements-grid">
                    {Object.entries(product.measurements).map(([key, val]) => (
                      <div key={key} className="measure-item">
                        <span className="measure-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                        <span className="measure-val">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CTA buttons */}
            <div className="product-cta">
              {product.isSold ? (
                <div className="sold-notice">
                  <span>Cette pièce a trouvé sa nouvelle propriétaire ✦</span>
                  <Link to="/shop" className="btn btn-secondary">
                    Voir d'autres pièces
                  </Link>
                </div>
              ) : (
                <button
                  className={`btn btn-primary add-to-cart-btn ${inCart ? 'in-cart' : ''} ${addedMsg ? 'success' : ''}`}
                  onClick={handleAddToCart}
                  disabled={inCart}
                >
                  <ShoppingBag size={16} />
                  {addedMsg ? 'Ajouté au panier !' : inCart ? 'Déjà dans le panier' : 'Ajouter au panier'}
                </button>
              )}
            </div>

            {/* Trust notes */}
            <div className="product-trust">
              <div className="trust-note">
                <span className="trust-note-dot" />
                <span>Livraison soignée sous 2-4 jours ouvrés</span>
              </div>
              <div className="trust-note">
                <span className="trust-note-dot" />
                <span>Authenticité garantie par notre équipe</span>
              </div>
              <div className="trust-note">
                <span className="trust-note-dot" />
                <span>Retours acceptés sous 14 jours</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── RELATED ── */}
      {related.length > 0 && (
        <section className="related-section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-tag">Vous aimerez aussi</span>
                <h2 className="section-title">Pièces similaires</h2>
                <div className="divider" />
              </div>
            </div>
            <div className="related-grid">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} delay={i * 80} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
