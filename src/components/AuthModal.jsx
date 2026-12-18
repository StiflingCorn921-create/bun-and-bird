import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { siteContent } from '../data/siteContent';
import { Button } from './Button';

export function AuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    closeAuthModal,
    login,
    signup,
  } = useAuth();

  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isAuthModalOpen) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  useEffect(() => {
    setError('');
  }, [isAuthModalOpen, authModalMode]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (authModalMode === 'login') {
        login({ identifier, password });
      } else {
        const isEmail = identifier.includes('@');
        signup({
          name,
          email: isEmail ? identifier : '',
          phone: !isEmail ? identifier : '',
          password,
        });
      }
    } catch (err) {
      setError(err.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-xs"
      onClick={closeAuthModal}
    >
      <div
        className="relative w-full max-w-md bg-cream-light border border-charcoal/15 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-5 right-5 p-2 rounded-xl text-charcoal-muted hover:text-charcoal hover:bg-cream transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup"
          aria-label={siteContent.common.closeAria}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center space-y-2">
          <img
            src={siteContent.brand.logoImage}
            alt={siteContent.brand.logoAlt}
            className="w-14 h-14 mx-auto rounded-2xl object-cover border border-charcoal/10 shadow-sm"
          />
          <h2 id="auth-modal-title" className="text-2xl font-bold text-charcoal">
            {authModalMode === 'login'
              ? siteContent.auth.loginTitle
              : siteContent.auth.signupTitle}
          </h2>
          <p className="text-xs sm:text-sm text-charcoal-muted">
            {siteContent.auth.loginSubtitle}
          </p>
        </div>

        <div className="flex bg-cream p-1 rounded-xl border border-charcoal/10">
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('login');
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors duration-200 cursor-pointer ${
              authModalMode === 'login'
                ? 'bg-cream-light text-charcoal shadow-xs'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            {siteContent.auth.tabLogin}
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthModalMode('signup');
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors duration-200 cursor-pointer ${
              authModalMode === 'signup'
                ? 'bg-cream-light text-charcoal shadow-xs'
                : 'text-charcoal-muted hover:text-charcoal'
            }`}
          >
            {siteContent.auth.tabSignup}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 bg-red-50 border border-red-300 rounded-xl text-xs text-red-800 font-bold"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {authModalMode === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="text-xs font-bold text-charcoal block mb-1.5">
                {siteContent.auth.nameLabel}
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={siteContent.auth.namePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 transition-colors duration-150"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-identifier" className="text-xs font-bold text-charcoal block mb-1.5">
              {siteContent.auth.identifierLabel}
            </label>
            <input
              id="auth-identifier"
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={siteContent.auth.identifierPlaceholder}
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 transition-colors duration-150"
            />
          </div>

          <div>
            <label htmlFor="auth-password" className="text-xs font-bold text-charcoal block mb-1.5">
              {siteContent.auth.passwordLabel}
            </label>
            <input
              id="auth-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={siteContent.auth.passwordPlaceholder}
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 transition-colors duration-150"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={loading}
            className="w-full text-base mt-2"
          >
            {authModalMode === 'login'
              ? siteContent.auth.loginSubmit
              : siteContent.auth.signupSubmit}
          </Button>
        </form>

        <div className="text-center pt-3 border-t border-charcoal/10">
          <p className="text-xs text-charcoal-muted">
            Fast sign-in for order tracking and saved delivery details.
          </p>
        </div>
      </div>
    </div>
  );
}
