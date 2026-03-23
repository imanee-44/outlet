import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Revenu Total', value: '12,450 DH', icon: <DollarSign size={20} />, trend: '+12.5%' },
    { label: 'Commandes', value: '156', icon: <ShoppingCart size={20} />, trend: '+8.2%' },
    { label: 'Clients', value: '1,240', icon: <Users size={20} />, trend: '+5.1%' },
    { label: 'Visites', value: '45,670', icon: <TrendingUp size={20} />, trend: '+18.4%' },
  ];

  return (
    <div className="dashboard-view animate-fade-in">
      <div className="section-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="section-title">Aperçu du Dashboard</h1>
          <p className="text-muted text-sm">Bienvenue, voici les statistiques de votre boutique aujourd'hui.</p>
        </div>
      </div>

      <div className="admin-stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.label}</h3>
              <div className="flex items-end gap-sm">
                <span className="stat-value">{stat.value}</span>
                <span className="text-xs text-accent fw-600" style={{ paddingBottom: '0.2rem' }}>{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3 className="text-sm fw-600 uppercase">Commandes Récentes</h3>
          <button className="btn btn-ghost text-xs">Tout voir</button>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID Commande</th>
                <th>Client</th>
                <th>Date</th>
                <th>Montant</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#ORD-8921</td>
                <td className="fw-500">Sarah Mansouri</td>
                <td className="text-muted">Il y a 2 heures</td>
                <td className="fw-600">850 DH</td>
                <td><span className="badge-status pending">En attente</span></td>
              </tr>
              <tr>
                <td>#ORD-8920</td>
                <td className="fw-500">Ahmed Alami</td>
                <td className="text-muted">Il y a 5 heures</td>
                <td className="fw-600">1,200 DH</td>
                <td><span className="badge-status shipped">Expédié</span></td>
              </tr>
              <tr>
                <td>#ORD-8919</td>
                <td className="fw-500">Sofia Bennani</td>
                <td className="text-muted">Hier</td>
                <td className="fw-600">450 DH</td>
                <td><span className="badge-status delivered">Livré</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
