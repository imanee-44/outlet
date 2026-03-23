import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Filter } from 'lucide-react';
import { products } from '../../data/products';

export default function AdminProducts() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-products animate-fade-in">
      <div className="admin-card-header" style={{ padding: '0 0 2rem 0', border: 'none' }}>
        <div>
          <h1 className="section-title">Gestion des Produits</h1>
          <p className="text-muted text-sm">Ajoutez, modifiez ou supprimez vos pièces uniques.</p>
        </div>
        <button className="btn btn-primary btn-sm" style={{ padding: '0.6rem 1.2rem' }}>
          <Plus size={16} /> Ajouter un produit
        </button>
      </div>

      <div className="admin-card" style={{ marginBottom: '2rem' }}>
        <div className="admin-card-header" style={{ background: 'var(--color-ivory)' }}>
          <div className="flex-1 max-width-md relative">
            <Search size={16} className="absolute text-muted" style={{ left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Rechercher par nom ou catégorie..." 
              className="input-field" 
              style={{ paddingLeft: '2.5rem', background: 'var(--color-white)' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-sm">
            <button className="btn btn-secondary btn-sm"><Filter size={14} /> Filtrer</button>
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Image</th>
                <th>Produit</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Stock</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(p => (
                <tr key={p.id}>
                  <td>
                    <img 
                      src={p.images[0]} 
                      alt="" 
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px' }} 
                    />
                  </td>
                  <td>
                    <div className="fw-600 text-dark">{p.name}</div>
                    <div className="text-xs text-muted" style={{ fontSize: '0.7rem' }}>ID: {p.id}</div>
                  </td>
                  <td className="text-muted lowercase">{p.category}</td>
                  <td className="fw-600">{p.price} DH</td>
                  <td>
                    {p.isSold ? (
                      <span className="badge-status" style={{ background: '#FFEBEE', color: '#D32F2F' }}>Vendu</span>
                    ) : (
                      <span className="badge-status" style={{ background: '#E8F5E9', color: '#388E3C' }}>1 en stock</span>
                    )}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="flex justify-end gap-sm">
                      <button className="btn-icon" style={{ background: 'var(--color-parchment)', color: 'var(--color-espresso)' }}>
                        <Edit2 size={14} />
                      </button>
                      <button className="btn-icon" style={{ background: '#FFEBEE', color: '#D32F2F' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
