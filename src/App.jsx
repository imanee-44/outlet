import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider, WishlistProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import './App.css';

function Layout({ children, hideFooter }) {
  return (
    <>
      <Navbar />
      {children}
      {!hideFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <WishlistProvider>
          <Routes>
            {/* Auth pages — no footer */}
            <Route path="/login" element={
              <Layout hideFooter>
                <Login />
              </Layout>
            } />
            <Route path="/register" element={
              <Layout hideFooter>
                <Register />
              </Layout>
            } />

            {/* Main pages */}
            <Route path="/" element={
              <Layout>
                <Home />
              </Layout>
            } />
            <Route path="/shop" element={
              <Layout>
                <Shop />
              </Layout>
            } />
            <Route path="/product/:slug" element={
              <Layout>
                <ProductDetail />
              </Layout>
            } />
            <Route path="/cart" element={
              <Layout>
                <Cart />
              </Layout>
            } />
            <Route path="/wishlist" element={
              <Layout>
                <Wishlist />
              </Layout>
            } />

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="settings" element={<div className="admin-content"><h1>Paramètres</h1><p>Configuration de la boutique.</p></div>} />
            </Route>

            {/* 404 */}
            <Route path="*" element={
              <Layout>
                <div className="not-found container" style={{ paddingTop: 'calc(var(--navbar-height) + 4rem)', paddingBottom: '6rem', textAlign: 'center' }}>
                  <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--color-soft-gray)' }}>404</h1>
                  <h2 style={{ marginBottom: '1rem' }}>Page introuvable</h2>
                  <a href="/" className="btn btn-primary">Accueil</a>
                </div>
              </Layout>
            } />
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
