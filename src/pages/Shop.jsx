import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, ChevronUp } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, sizes, conditions } from '../data/products';
import './Shop.css';

export default function Shop() {
  const [searchParams]      = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(searchParams.get('cat') || 'all');
  const [activeSizes, setActiveSizes]       = useState([]);
  const [activeConditions, setActiveConditions] = useState([]);
  const [sortBy, setSortBy]                 = useState('default');
  const [filterOpen, setFilterOpen]         = useState(false);
  const [openSection, setOpenSection]       = useState({ cat: true, size: true, condition: true });

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  const toggleSize = (s) =>
    setActiveSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);

  const toggleCondition = (c) =>
    setActiveConditions(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);

  const toggleSection = (key) =>
    setOpenSection(prev => ({ ...prev, [key]: !prev[key] }));

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveSizes([]);
    setActiveConditions([]);
    setSortBy('default');
  };

  let filtered = products.filter(p => {
    const byCat  = activeCategory === 'all' || p.category === activeCategory;
    const bySize = activeSizes.length === 0 || activeSizes.includes(p.size);
    const byCond = activeConditions.length === 0 || activeConditions.includes(p.condition);
    return byCat && bySize && byCond;
  });

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === 'new') filtered = [...filtered].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

  const hasFilters = activeCategory !== 'all' || activeSizes.length > 0 || activeConditions.length > 0;

  return (
    <main className="shop-page" style={{ paddingTop: 'var(--navbar-height)' }}>

      {/* Page header */}
      <div className="shop-hero">
        <div className="container">
          <span className="section-tag">Collection</span>
          <h1 className="shop-title">La Boutique</h1>
          <p className="shop-subtitle">
            {filtered.length} pièce{filtered.length !== 1 ? 's' : ''} authentic{filtered.length !== 1 ? 'es' : 'e'} disponible{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="container">
        <div className="shop-layout">

          {/* ── SIDEBAR FILTERS ── */}
          <aside className={`shop-sidebar ${filterOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
              <h3>Filtres</h3>
              {hasFilters && (
                <button className="reset-btn" onClick={resetFilters}>
                  Réinitialiser
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="filter-section">
              <button className="filter-section-header" onClick={() => toggleSection('cat')}>
                <span>Catégories</span>
                {openSection.cat ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {openSection.cat && (
                <div className="filter-options">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      className={`filter-option ${activeCategory === cat.id ? 'active' : ''}`}
                      onClick={() => setActiveCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sizes */}
            <div className="filter-section">
              <button className="filter-section-header" onClick={() => toggleSection('size')}>
                <span>Tailles</span>
                {openSection.size ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {openSection.size && (
                <div className="filter-options size-grid">
                  {sizes.map(s => (
                    <button
                      key={s}
                      className={`size-btn ${activeSizes.includes(s) ? 'active' : ''}`}
                      onClick={() => toggleSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Condition */}
            <div className="filter-section">
              <button className="filter-section-header" onClick={() => toggleSection('condition')}>
                <span>État</span>
                {openSection.condition ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {openSection.condition && (
                <div className="filter-options">
                  {conditions.map(c => (
                    <button
                      key={c}
                      className={`filter-option ${activeConditions.includes(c) ? 'active' : ''}`}
                      onClick={() => toggleCondition(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* ── PRODUCT GRID ── */}
          <div className="shop-main">
            {/* Toolbar */}
            <div className="shop-toolbar">
              <div className="toolbar-left">
                <button className="btn btn-ghost filter-toggle-btn" onClick={() => setFilterOpen(o => !o)}>
                  <SlidersHorizontal size={15} />
                  Filtres
                  {hasFilters && <span className="filter-active-dot" />}
                </button>

                {/* Active filter tags */}
                {hasFilters && (
                  <div className="active-filters">
                    {activeCategory !== 'all' && (
                      <span className="filter-tag">
                        {categories.find(c => c.id === activeCategory)?.label}
                        <button onClick={() => setActiveCategory('all')}><X size={10} /></button>
                      </span>
                    )}
                    {activeSizes.map(s => (
                      <span key={s} className="filter-tag">
                        {s}
                        <button onClick={() => toggleSize(s)}><X size={10} /></button>
                      </span>
                    ))}
                    {activeConditions.map(c => (
                      <span key={c} className="filter-tag">
                        {c}
                        <button onClick={() => toggleCondition(c)}><X size={10} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="toolbar-right">
                <span className="toolbar-count">{filtered.length} résultat{filtered.length !== 1 ? 's' : ''}</span>
                <select
                  className="sort-select"
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                >
                  <option value="default">Trier par défaut</option>
                  <option value="new">Nouveautés</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                </select>
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="shop-grid">
                {filtered.map((p, i) => (
                  <ProductCard key={p.id} product={p} delay={i * 60} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">✦</div>
                <h3>Aucune pièce trouvée</h3>
                <p>Essayez de modifier vos filtres pour découvrir d'autres pièces.</p>
                <button className="btn btn-secondary" onClick={resetFilters}>
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
