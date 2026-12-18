import { Link } from 'react-router-dom';
import { Button } from './Button';

export function EmptyState({
  icon = 'search',
  title,
  subtitle,
  actionLabel,
  onAction,
  actionTo,
  className = '',
}) {
  return (
    <div
      className={`text-center py-16 px-6 max-w-lg mx-auto bg-cream-light border border-charcoal/10 rounded-2xl shadow-md space-y-5 ${className}`}
    >
      <div className="w-16 h-16 mx-auto rounded-2xl bg-cream border border-charcoal/10 flex items-center justify-center text-ketchup">
        {icon === 'bag' ? (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        ) : (
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-charcoal tracking-tight">{title}</h3>
        {subtitle && <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">{subtitle}</p>}
      </div>
      {actionLabel && actionTo && (
        <div className="pt-2">
          <Link
            to={actionTo}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-bold bg-ketchup hover:bg-ketchup-hover text-white shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ketchup"
          >
            {actionLabel}
          </Link>
        </div>
      )}
      {actionLabel && onAction && !actionTo && (
        <div className="pt-2">
          <Button type="button" variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
