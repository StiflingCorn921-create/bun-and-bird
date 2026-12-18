import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export function Header({ itemCount: propItemCount }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const { itemCount: contextItemCount } = useCart();
  const { user, isAuthenticated, openAuthModal, logout } = useAuth();
  const itemCount = propItemCount !== undefined ? propItemCount : contextItemCount;

  const toggleMobileMenu = () => setMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const getNavLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-xl text-sm font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
      isActive
        ? 'text-white bg-ketchup shadow-sm'
        : 'text-charcoal hover:text-ketchup hover:bg-cream'
    }`;

  return (
    <div className="sticky top-4 z-40 px-4 sm:px-6 lg:px-8">
      <header className="max-w-7xl mx-auto bg-cream-light/95 backdrop-blur-md border border-charcoal/10 rounded-2xl shadow-lg">
        <div className="px-4 sm:px-6">
          <div className="flex items-center justify-between h-18">
            <Link
              to="/"
              onClick={closeMobileMenu}
              aria-label={siteContent.nav.brandAria}
              className="flex items-center gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup rounded-xl p-1"
            >
              <img
                src={siteContent.brand.logoImage}
                alt={siteContent.brand.logoAlt}
                className="w-10 h-10 rounded-xl object-cover border border-charcoal/10 shadow-xs"
              />
              <div className="flex flex-col">
                <span className="font-display text-lg md:text-xl font-bold tracking-tight text-ketchup uppercase leading-none">
                  {siteContent.brand.name}
                </span>
                <span className="text-[11px] font-semibold text-charcoal-muted hidden sm:inline-block mt-0.5">
                  {siteContent.brand.tagline}
                </span>
              </div>
            </Link>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
              <NavLink to="/" end className={getNavLinkClass}>
                {siteContent.nav.home}
              </NavLink>
              <NavLink to="/menu" className={getNavLinkClass}>
                {siteContent.nav.menu}
              </NavLink>
              <NavLink to="/branches" className={getNavLinkClass}>
                {siteContent.nav.branches}
              </NavLink>
            </nav>

            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setAccountMenuOpen((prev) => !prev)}
                    aria-expanded={accountMenuOpen}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-cream border border-charcoal/15 text-xs font-bold text-charcoal hover:border-ketchup/40 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup"
                  >
                    <div className="w-6 h-6 rounded-full bg-charcoal text-cream font-bold flex items-center justify-center text-[11px]">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span className="max-w-[100px] truncate">{user?.name || 'Account'}</span>
                    <svg className="w-4 h-4 text-charcoal-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {accountMenuOpen && (
                    <div
                      className="absolute right-0 mt-2 w-56 bg-cream-light border border-charcoal/15 rounded-2xl p-3 shadow-xl space-y-2 z-50"
                      onMouseLeave={() => setAccountMenuOpen(false)}
                    >
                      <div className="px-2 py-1.5 border-b border-charcoal/10">
                        <span className="text-xs font-bold text-charcoal block truncate">
                          {user?.name || 'Account'}
                        </span>
                        <span className="text-[11px] text-charcoal-muted block truncate">
                          {user?.email || user?.phone || ''}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setAccountMenuOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-2 text-xs font-bold text-ketchup hover:bg-cream rounded-xl transition-colors duration-150 cursor-pointer"
                      >
                        {siteContent.auth.logoutBtn}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="text-sm font-bold text-charcoal hover:text-ketchup px-3.5 py-2 rounded-xl hover:bg-cream transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup"
                >
                  {siteContent.nav.login}
                </button>
              )}

              <NavLink
                to="/cart"
                aria-label={siteContent.nav.viewCartAria}
                className={({ isActive }) =>
                  `relative inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
                    isActive
                      ? 'bg-charcoal text-cream shadow-md'
                      : 'bg-mustard-hover text-white hover:bg-amber-800 shadow-sm'
                  }`
                }
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span>{siteContent.nav.cart}</span>
                {itemCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold bg-ketchup text-white rounded-full">
                    {itemCount}
                  </span>
                )}
              </NavLink>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <NavLink
                to="/cart"
                onClick={closeMobileMenu}
                aria-label={siteContent.nav.viewCartAria}
                className="relative p-2.5 rounded-xl bg-mustard-hover text-white transition-colors duration-200 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-[11px] font-bold bg-ketchup text-white rounded-full border-2 border-cream-light">
                    {itemCount}
                  </span>
                )}
              </NavLink>

              <button
                type="button"
                onClick={toggleMobileMenu}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? siteContent.nav.closeMenuAria : siteContent.nav.openMenuAria}
                className="p-2.5 rounded-xl text-charcoal hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup transition-colors duration-200 cursor-pointer"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-charcoal/10 px-4 pt-3 pb-5 space-y-1.5">
            <NavLink
              to="/"
              end
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-bold text-base transition-colors duration-150 ${
                  isActive ? 'bg-ketchup text-white' : 'text-charcoal hover:bg-cream'
                }`
              }
            >
              {siteContent.nav.home}
            </NavLink>
            <NavLink
              to="/menu"
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-bold text-base transition-colors duration-150 ${
                  isActive ? 'bg-ketchup text-white' : 'text-charcoal hover:bg-cream'
                }`
              }
            >
              {siteContent.nav.menu}
            </NavLink>
            <NavLink
              to="/branches"
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-xl font-bold text-base transition-colors duration-150 ${
                  isActive ? 'bg-ketchup text-white' : 'text-charcoal hover:bg-cream'
                }`
              }
            >
              {siteContent.nav.branches}
            </NavLink>
            <NavLink
              to="/cart"
              onClick={closeMobileMenu}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-3 rounded-xl font-bold text-base transition-colors duration-150 ${
                  isActive ? 'bg-charcoal text-cream' : 'bg-mustard-hover text-white'
                }`
              }
            >
              <span>{siteContent.nav.cart}</span>
              {itemCount > 0 && (
                <span className="px-2.5 py-0.5 text-xs font-bold bg-ketchup text-white rounded-full">
                  {itemCount}
                </span>
              )}
            </NavLink>

            <div className="pt-2 border-t border-charcoal/10">
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between p-3 bg-cream rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-charcoal block">
                      {user?.name || 'Account'}
                    </span>
                    <span className="text-[11px] text-charcoal-muted">
                      {user?.email || user?.phone || ''}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                    className="text-xs font-bold text-ketchup hover:underline cursor-pointer"
                  >
                    {siteContent.auth.logoutBtn}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    openAuthModal('login');
                  }}
                  className="w-full py-3 rounded-xl bg-charcoal text-cream font-bold text-sm text-center cursor-pointer hover:bg-charcoal/90 transition-colors duration-150"
                >
                  {siteContent.nav.login} / {siteContent.auth.tabSignup}
                </button>
              )}
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
