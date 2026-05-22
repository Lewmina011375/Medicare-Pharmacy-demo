import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { isLoggedIn, isAdmin, logout } from '../services/userService';

const navLinkClasses = ({ isActive }) =>
  `text-sm font-medium text-gray-700 transition hover:text-primary-500 ${isActive ? '!text-primary-500' : ''}`;

const ADMIN_TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'users', label: 'Users' },
  { id: 'orders', label: 'Orders' },
  { id: 'prescriptions', label: 'Prescriptions' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'payments', label: 'Payments' },
  { id: 'reports', label: 'Reports' },
  { id: 'settings', label: 'Settings' }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loggedIn = isLoggedIn();
  const admin = isAdmin();
  const isAdminPage = location.pathname === '/admin';
  const activeAdminTab = searchParams.get('tab') || 'dashboard';

  if (isAdminPage && admin) {
    return (
      <header className="sticky top-0 z-40 border-b border-primary-900/20 bg-dark-900/95 backdrop-blur-xl shadow-glass">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-lg shadow-primary-500/30">
              <span className="text-lg font-semibold">M</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-white">Medicare Admin</span>
              <span className="text-xs text-gray-400">Admin panel</span>
            </div>
          </Link>

          <div className="scrollbar-hide flex flex-1 justify-center gap-1 overflow-x-auto px-4 md:gap-2">
            {ADMIN_TABS.map((tab) => (
              <NavLink
                key={tab.id}
                to={`/admin?tab=${tab.id}`}
                className={`whitespace-nowrap px-3 py-2 text-xs font-medium transition md:px-4 ${
                  activeAdminTab === tab.id
                    ? 'border-b-2 border-primary-400 text-primary-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link to="/" className="text-xs text-gray-400 hover:text-white">
              Back to site
            </Link>
            <button
              type="button"
              onClick={() => { logout(); navigate('/'); }}
              className="rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5"
            >
              Log out
            </button>
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl shadow-glass">
      {/* Premium top bar with green gradient */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs md:px-6">
          <p className="font-medium">🏥 Premium Healthcare: Your trusted online pharmacy</p>
          <div className="flex items-center gap-4">
            <span className="flex cursor-pointer items-center gap-1 transition hover:opacity-80">English <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></span>
            <span className="flex cursor-pointer items-center gap-1 transition hover:opacity-80">USD $ <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></span>
          </div>
        </div>
      </div>
      {/* Main header with green theme */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2 transition hover:opacity-90">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 text-white shadow-lg shadow-primary-500/30">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">Moving Medicine</span>
        </Link>

        <div className="hidden flex-1 justify-center gap-8 md:flex">
          <NavLink to="/" className={navLinkClasses({ isActive: location.pathname === '/' })}>Home</NavLink>
          <NavLink to="/shop" className={navLinkClasses({ isActive: location.pathname.startsWith('/shop') })}>Shop</NavLink>
          <NavLink to="/pages" className={navLinkClasses({ isActive: location.pathname === '/pages' })}>Pages</NavLink>
          <NavLink to="/blog" className={navLinkClasses({ isActive: location.pathname === '/blog' })}>Blog</NavLink>
          <NavLink to="/contact" className={navLinkClasses({ isActive: location.pathname === '/contact' })}>Contact</NavLink>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link to={loggedIn ? '/profile' : '/login'} className="rounded-xl p-2.5 text-gray-600 transition-all hover:bg-gradient-to-br hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 hover:shadow-md" title="Account">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </Link>
          <Link to="/shop" className="rounded-xl p-2.5 text-gray-600 transition-all hover:bg-gradient-to-br hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 hover:shadow-md" title="Wishlist">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
          </Link>
          <Link to="/cart" className="rounded-xl p-2.5 text-gray-600 transition-all hover:bg-gradient-to-br hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 hover:shadow-md" title="Cart">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </Link>
          <button type="button" onClick={() => navigate('/shop')} className="rounded-xl p-2.5 text-gray-600 transition-all hover:bg-gradient-to-br hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 hover:shadow-md" title="Search">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </button>
          {admin && <NavLink to="/admin" className="rounded-lg px-3 py-1.5 text-sm font-semibold text-gray-600 transition-all hover:bg-gradient-to-r hover:from-primary-500 hover:to-primary-600 hover:text-white hover:shadow-lg shadow-primary-500/30">Admin</NavLink>}
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition-all hover:border-primary-300 hover:bg-gradient-to-br hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 hover:shadow-md md:hidden" onClick={() => setOpen((v) => !v)}>
          <span className="sr-only">Menu</span>
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-gray-200/50 bg-white/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            <NavLink to="/" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Home</NavLink>
            <NavLink to="/shop" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Shop</NavLink>
            <NavLink to="/pages" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Pages</NavLink>
            <NavLink to="/blog" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Blog</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Contact</NavLink>
            <NavLink to="/cart" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Cart</NavLink>
            {loggedIn && <NavLink to="/profile" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">My Account</NavLink>}
            {loggedIn && <NavLink to="/orders" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Orders</NavLink>}
            {admin && <NavLink to="/admin" onClick={() => setOpen(false)} className="rounded-lg py-2.5 px-3 text-sm font-medium text-gray-700 transition hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600">Admin</NavLink>}
            <div className="mt-2 flex gap-2 border-t border-gray-100 pt-2">
              {loggedIn ? (
                <button type="button" onClick={() => { logout(); navigate('/'); setOpen(false); }} className="w-full rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5">Log out</button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="w-full rounded-lg border-2 border-primary-500 px-4 py-2.5 text-sm font-semibold text-primary-600 transition hover:bg-primary-50">Log in</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="w-full rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-primary-500/50 hover:-translate-y-0.5">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

