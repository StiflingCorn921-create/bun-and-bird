export function Badge({ children, variant = 'mustard', className = '' }) {
  const variantClasses = {
    mustard: 'bg-gold-soft text-charcoal border border-mustard/40 font-bold',
    ketchup: 'bg-ketchup text-white font-bold',
    charcoal: 'bg-charcoal text-cream font-semibold',
    neutral: 'bg-cream text-charcoal border border-charcoal/15 font-semibold',
    success: 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold',
  };

  const selectedClass = variantClasses[variant] || variantClasses.mustard;

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs uppercase tracking-wider ${selectedClass} ${className}`}
    >
      {children}
    </span>
  );
}
