import { Link } from 'react-router-dom';
import { siteContent } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream mt-auto border-t-4 border-mustard">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-2 space-y-4">
            <Link
              to="/"
              aria-label={siteContent.nav.brandAria}
              className="inline-flex items-center gap-3 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mustard rounded-xl"
            >
              <img
                src={siteContent.brand.logoImage}
                alt={siteContent.brand.logoAlt}
                className="w-11 h-11 rounded-xl object-cover border border-cream/20"
              />
              <span className="font-display text-2xl font-bold tracking-tight text-gold-soft uppercase">
                {siteContent.brand.name}
              </span>
            </Link>
            <p className="text-sm sm:text-base text-cream/85 max-w-md leading-relaxed">
              {siteContent.footer.brandDescription}
            </p>
            <p className="text-xs text-cream/65 pt-3 border-t border-cream/15">
              {siteContent.footer.studentExamNote}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gold-soft uppercase tracking-widest">
              {siteContent.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-cream/85 hover:text-gold-soft transition-colors duration-200 inline-block py-1 cursor-pointer"
                >
                  {siteContent.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-cream/85 hover:text-gold-soft transition-colors duration-200 inline-block py-1 cursor-pointer"
                >
                  {siteContent.nav.menu}
                </Link>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-cream/85 hover:text-gold-soft transition-colors duration-200 inline-block py-1 cursor-pointer"
                >
                  {siteContent.nav.branches}
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-cream/85 hover:text-gold-soft transition-colors duration-200 inline-block py-1 cursor-pointer"
                >
                  {siteContent.nav.cart}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gold-soft uppercase tracking-widest">
              {siteContent.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-cream/85">
              <p className="flex items-center gap-2.5 font-medium">
                <svg className="w-4 h-4 text-gold-soft shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{siteContent.footer.customerCare}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <svg className="w-4 h-4 text-gold-soft shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{siteContent.footer.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/70 gap-4 text-center sm:text-left">
          <p>{siteContent.footer.copyright}</p>
          <p>{siteContent.brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
