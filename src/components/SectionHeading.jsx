import { Badge } from './Badge';

export function SectionHeading({
  badge,
  title,
  subtitle,
  centered = false,
  inverted = false,
  className = '',
}) {
  return (
    <div className={`space-y-3 ${centered ? 'text-center' : ''} ${className}`}>
      {badge && (
        <div>
          <Badge variant={inverted ? 'mustard' : 'ketchup'}>{badge}</Badge>
        </div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight ${
          inverted ? 'text-cream' : 'text-charcoal'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${inverted ? 'text-cream/80' : 'text-charcoal-muted'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
