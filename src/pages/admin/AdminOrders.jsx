import { Search, Eye, Download, MoreVertical } from 'lucide-react';

export default function AdminOrders() {
  const orders = [
    { id: 'ORD-8921', customer: 'Sarah Mansouri', email: 'sarah.m@gmail.com', date: '17 Mars 2026', total: '850 DH', status: 'pending', items: 2 },
    { id: 'ORD-8920', customer: 'Ahmed Alami', email: 'ahmed.alami@hotmail.fr', date: '17 Mars 2026', total: '1,200 DH', status: 'shipped', items: 1 },
    { id: 'ORD-8919', customer: 'Sofia Bennani', email: 'sofia.b@outlook.com', date: '16 Mars 2026', total: '450 DH', status: 'delivered', items: 1 },
    { id: 'ORD-8918', customer: 'Yassine Karim', email: 'yassine.k@gmail.com', date: '15 Mars 2026', total: '2,100 DH', status: 'delivered', items: 3 },
    { id: 'ORD-8917', customer: 'Leila Tazi', email: 'leila.t@yahoo.fr', date: '14 Mars 2026', total: '780 DH', status: 'delivered', items: 1 },
  ];

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'shipped': return 'Expédié';
      case 'delivered': return 'Livré';
      default: return status;
    }
  };

  return (
    <div className="admin-orders animate-fade-in">
      <div className="admin-card-header" style={{ padding: '0 0 2rem 0', border: 'none' }}>
        <div>
          <h1 className="section-title">Gestion des Commandes</h1>
          <p className="text-muted text-sm">Suivez et gérez les commandes de vos clients.</p>
        </div>
        <button className="btn btn-secondary btn-sm" style={{ padding: '0.6rem 1.2rem' }}>
          <Download size={16} /> Exporter
        </button>
      </div>

      <div className="admin-card" style={{ marginBottom: '2rem' }}>
        <div className="admin-card-header" style={{ background: 'var(--color-ivory)' }}>
          <div className="flex-1 max-width-md relative">
            <Search size={16} className="absolute text-muted" style={{ left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input 
              type="text" 
              placeholder="Rechercher par n° de commande ou client..." 
              className="input-field" 
              style={{ paddingLeft: '2.5rem', background: 'var(--color-white)' }}
            />
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Commande</th>
                <th>Client</th>
                <th>Date</th>
                <th>Articles</th>
                <th>Montant</th>
                <th>Statut</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td className="fw-600 text-dark">{order.id}</td>
                  <td>
                    <div className="fw-500">{order.customer}</div>
                    <div className="text-xs text-muted" style={{ fontSize: '0.7rem' }}>{order.email}</div>
                  </td>
                  <td className="text-muted">{order.date}</td>
                  <td>{order.items} {order.items > 1 ? 'pièces' : 'pièce'}</td>
                  <td className="fw-600">{order.total}</td>
                  <td>
                    <span className={`badge-status ${order.status}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div className="flex justify-end gap-sm">
                      <button className="btn-icon" style={{ background: 'var(--color-parchment)', color: 'var(--color-espresso)' }}>
                        <Eye size={14} />
                      </button>
                      <button className="btn-icon">
                        <MoreVertical size={14} />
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
