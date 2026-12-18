export function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const baseClasses =
    'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ketchup disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const sizeClasses = {
    sm: 'px-3.5 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-7 py-3.5 text-base sm:text-lg gap-2.5',
  };

  const variantClasses = {
    primary: 'bg-ketchup hover:bg-ketchup-hover text-white shadow-md hover:shadow-lg hover:-translate-y-0.5',
    secondary: 'bg-mustard-hover hover:bg-amber-800 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5',
    outline: 'border-2 border-ketchup text-ketchup bg-transparent hover:bg-ketchup hover:text-white',
    ghost: 'text-charcoal hover:bg-charcoal/10',
    danger: 'bg-red-800 hover:bg-red-900 text-white',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${baseClasses} ${sizeClasses[size] || sizeClasses.md} ${variantClasses[variant] || variantClasses.primary} ${className}`}
    >
      {children}
    </button>
  );
}
