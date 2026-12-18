import { Link } from 'react-router-dom';
import { siteContent } from '../data/siteContent';

export default function NotFound() {
  return (
    <div className="flex-1 flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md mx-auto bg-cream-light border border-charcoal/10 rounded-3xl p-8 sm:p-10 shadow-lg space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-cream border border-ketchup/20 text-ketchup flex items-center justify-center">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="inline-block px-4 py-1 rounded-full bg-cream text-ketchup font-extrabold text-xl border border-ketchup/20">
          {siteContent.notFound.code}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-charcoal">
          {siteContent.notFound.title}
        </h1>
        <p className="text-charcoal-muted leading-relaxed">
          {siteContent.notFound.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold bg-ketchup text-white hover:bg-ketchup-hover transition-colors duration-200 shadow-sm cursor-pointer"
          >
            {siteContent.notFound.homeBtn}
          </Link>
          <Link
            to="/menu"
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold bg-mustard-hover text-white hover:bg-amber-800 transition-colors duration-200 shadow-sm cursor-pointer"
          >
            {siteContent.notFound.menuBtn}
          </Link>
        </div>
      </div>
    </div>
  );
}
