export function LuxuryEmblem({ brand, className = 'emblem-svg' }: { brand: string; className?: string }) {
  switch (brand) {
    case 'Mercedes':
    case 'Mercedes-Benz':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 2.5V12m0 0l8 5.2M12 12l-8 5.2" />
        </svg>
      );
    case 'BMW':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9.5" />
          <circle cx="12" cy="12" r="5.5" />
          <path d="M12 6.5V17.5M6.5 12H17.5" />
          <path d="M12 6.5A5.5 5.5 0 0 1 17.5 12H12V6.5z" fill="currentColor" opacity="0.4" />
          <path d="M12 17.5A5.5 5.5 0 0 1 6.5 12H12v5.5z" fill="currentColor" opacity="0.4" />
        </svg>
      );
    case 'Audi':
      return (
        <svg className={`${className} emblem-wide`} aria-hidden="true" viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="8" cy="8" r="5.2" />
          <circle cx="16" cy="8" r="5.2" />
          <circle cx="24" cy="8" r="5.2" />
          <circle cx="32" cy="8" r="5.2" />
        </svg>
      );
    case 'Porsche':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <path d="M5.5 3.5h13v8c0 4.6-3.2 7.8-6.5 9.2-3.3-1.4-6.5-4.6-6.5-9.2v-8z" />
          <path d="M5.5 11h13M12 3.5v17" />
        </svg>
      );
    case 'Jaguar':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" />
          <path d="M7.5 12h9M10 9.5l4 5" />
        </svg>
      );
    case 'Volvo':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <circle cx="11.5" cy="12.5" r="7.5" />
          <path d="M16.8 7.2L21 3m0 0h-4m4 0v4M6 12.5h11" />
        </svg>
      );
    case 'Land Rover':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" />
          <path d="M6.5 12h11M12 8.5v7" opacity="0.7" />
        </svg>
      );
    case 'Lexus':
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <ellipse cx="12" cy="12" rx="10" ry="6.8" />
          <path d="M12.5 7.5L8.8 15.5h7.2" />
        </svg>
      );
    default:
      return (
        <svg className={className} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <path d="M2 12h6l4-4 4 4h6M6.5 14.5h11" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
  }
}
