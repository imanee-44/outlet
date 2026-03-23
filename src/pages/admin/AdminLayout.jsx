import { NavLink, Outlet, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ClipboardList, 
  Settings, 
  LogOut, 
  User, 
  Bell 
} from 'lucide-react';
import './Admin.css';

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            SB <span style={{ color: 'var(--color-nude)' }}>·</span> Outlet
          </Link>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Tableau de bord</span>
          </NavLink>
          <NavLink to="/admin/products" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <ShoppingBag size={18} />
            <span>Produits</span>
          </NavLink>
          <NavLink to="/admin/orders" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <ClipboardList size={18} />
            <span>Commandes</span>
          </NavLink>
          <NavLink to="/admin/settings" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
            <Settings size={18} />
            <span>Paramètres</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link">
            <LogOut size={18} />
            <span>Quitter Dashboard</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <h2 className="text-sm fw-600 uppercase ls-wide">Panel Administration</h2>
          </div>
          <div className="topbar-right flex items-center gap-md">
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-sm">
              <div className="text-right">
                <p className="text-xs fw-600">Admin SB</p>
                <p className="text-xs text-muted" style={{ fontSize: '0.65rem' }}>Administrateur</p>
              </div>
              <div className="admin-avatar" style={{ 
                width: '32px', 
                height: '32px', 
                borderRadius: '50%', 
                background: 'var(--color-parchment)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <User size={16} color="var(--color-terracotta)" />
              </div>
            </div>
          </div>
        </header>

        <section className="admin-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
