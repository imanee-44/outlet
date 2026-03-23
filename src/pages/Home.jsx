import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import heroImg from '../assets/hero-bg.png';
import { products, categories } from '../data/products';
import './Home.css';

const HERO_SLIDES = [
  {
    image: heroImg,
    tag: 'Mode Vintage',
    title: "L'Elegance du Deja-vecu",
    titleLines: ["L'Elegance du", 'Deja-vecu'],
    sub: 'Des pieces selectionnees avec soin pour leur caractere unique',
  },
];

const MARQUEE_ITEMS = ['Mode Durable', 'Piece Unique', 'Vintage', 'Authentique', 'Second-main', 'Style Intemporel'];

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    city: 'Paris',
    text: 'Un vrai coup de coeur ! Ma robe fleurie des annees 70 est une merveille. On sent que chaque piece a ete soigneusement selectionnee.',
    rating: 5,
  },
  {
    name: 'Ines L.',
    city: 'Lyon',
    text: "J'adore le concept de la piece unique - plus de risque de croiser quelqu'un avec le meme vetement. La qualite est au rendez-vous.",
    rating: 5,
  },
  {
    name: 'Camille D.',
    city: 'Bordeaux',
    text: 'Livraison soignee, emballage magnifique, et la piece etait exactement comme decrite. Je recommande vivement SB Outlet !',
    rating: 5,
  },
];

const CAT_DATA = [
  { slug: 'caftans',    label: 'Caftans',    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=75' },
  { slug: 'jellaba',    label: 'Jellaba',    img: 'https://images.unsplash.com/photo-1518458028434-5cf900293026?w=500&q=75' },
  { slug: 'blazers',    label: 'Blazers',    img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=75' },
  { slug: 'vestes',     label: 'Vestes',     img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=75' },
  { slug: 'sweats',     label: 'Sweats',     img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=75' },
  { slug: 'ensembles',  label: 'Ensembles',  img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=75' },
  { slug: 'sacs',       label: 'Sacs',       img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&q=75' },
  { slug: 'bas',        label: 'Bas',        img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=75' },
  { slug: 'robes',      label: 'Robes',      img: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?w=500&q=75' },
];

const TRUST_ITEMS = [
  { icon: '\u2726', label: 'Une piece unique par article' },
  { icon: '\u2726', label: 'Authenticite garantie' },
  { icon: '\u2726', label: 'Livraison soignee' },
  { icon: '\u2726', label: 'Mode responsable' },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const featured    = products.filter(p => !p.isSold).slice(0, 8);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const current = HERO_SLIDES[slide];

  return (
    <main className="home">

      {/* HERO */}
      <section className="hero">
        {HERO_SLIDES.map((s, i) => (
          <div key={i} className={`hero-slide ${i === slide ? 'active' : ''}`}>
            <img src={s.image} alt="" className="hero-img" />
            <div className="hero-img-gradient" />
          </div>
        ))}

        <div className="hero-content container">
          <div className="hero-text animate-fade-in">
            <span className="hero-tag">
              <Sparkles size={11} />
              {current.tag}
            </span>
            <h1 className="hero-title">
              {current.titleLines.map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
            </h1>
            <p className="hero-sub">{current.sub}</p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Decouvrir la boutique <ArrowRight size={14} />
              </Link>
              <Link to="/about" className="btn btn-secondary hero-btn-sec">
                Notre histoire
              </Link>
            </div>
          </div>
        </div>

        <div className="hero-dots">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === slide ? 'active' : ''}`}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="hero-scroll-hint">
          <div className="scroll-line" />
          <span>Defiler</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <div key={i} className="marquee-item">
              <span className="marquee-dot" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Explorer</span>
            <h2 className="section-title">Toutes les categories</h2>
            <div className="divider divider-center" />
          </div>
          <div className="categories-grid">
            {CAT_DATA.map((cat, i) => (
              <Link
                key={cat.slug}
                to={`/shop?cat=${cat.slug}`}
                className="cat-card animate-fade-in"
                style={{ animationDelay: `${i * 100}ms`, opacity: 0 }}
              >
                <div className="cat-img-wrap">
                  <img src={cat.img} alt={cat.label} className="cat-img" />
                  <div className="cat-overlay" />
                </div>
                <div className="cat-label">
                  <span>{cat.label}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BAND */}
      <div className="trust-band">
        <div className="container">
          <div className="trust-items">
            {TRUST_ITEMS.map((item, i) => (
              <div key={i} className="trust-item">
                <span className="trust-icon">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NEW ARRIVALS */}
      {newArrivals.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-tag">Arrivages</span>
                <h2 className="section-title">Nouvelles Pieces</h2>
                <div className="divider" />
              </div>
              <Link to="/shop?filter=new" className="btn btn-ghost see-all-btn">
                Tout voir <ArrowRight size={14} />
              </Link>
            </div>
            <div className="products-grid">
              {newArrivals.map((p, i) => (
                <ProductCard key={p.id} product={p} delay={i * 100} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* EDITORIAL BANNER */}
      <section className="editorial-banner">
        <div className="editorial-inner">
          <img
            src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=1400&q=80"
            alt="Atelier vintage"
            className="editorial-img"
          />
          <div className="editorial-overlay" />
          <div className="editorial-content container">
            <div className="editorial-text">
              <span className="editorial-tag">Notre histoire</span>
              <h2 className="editorial-title">
                La beaute du vintage,<br />
                <em>revisitee pour aujourd&apos;hui.</em>
              </h2>
              <p className="editorial-desc">
                SB Outlet est nee d&apos;une passion pour la mode intemporelle &mdash;
                chaque piece est choisie pour son unicite, son histoire, et sa qualite.
              </p>
              <Link to="/about" className="btn btn-outline-dark editorial-btn">
                Decouvrir notre histoire
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ALL PRODUCTS */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Collection</span>
              <h2 className="section-title">Toutes les pieces</h2>
              <div className="divider" />
            </div>
            <Link to="/shop" className="btn btn-ghost see-all-btn">
              Voir tout <ArrowRight size={14} />
            </Link>
          </div>

          <div className="cat-pills">
            {categories.map(c => (
              <Link
                key={c.id}
                to={c.id === 'all' ? '/shop' : `/shop?cat=${c.id}`}
                className="cat-pill"
              >
                {c.label}
              </Link>
            ))}
          </div>

          <div className="products-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} delay={i * 80} />
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '3rem' }}>
            <Link to="/shop" className="btn btn-secondary">
              Voir toute la collection <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-tag">Avis</span>
            <h2 className="section-title">Elles en parlent</h2>
            <div className="divider divider-center" />
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="testimonial-card animate-fade-in"
                style={{ animationDelay: `${i * 120}ms`, opacity: 0 }}
              >
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={12} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-city">{t.city}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
