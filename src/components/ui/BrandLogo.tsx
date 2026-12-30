import Link from 'next/link';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const isDarkBg = variant === 'dark';

  return (
    <Link href="/" className="brand-logo" aria-label="DriveMechanic Home">
      <span className="brand-mark" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 17h14M6 17l1.6-4.8A2 2 0 0 1 9.5 10.8h5a2 2 0 0 1 1.9 1.4L18 17" />
          <path d="M5 17v1.5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V17M16 17v1.5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V17" />
          <path d="M13.5 3.5l-2 3.5h2.5l-1.5 3" stroke="#FFCF54" strokeWidth="2.1" />
        </svg>
      </span>
      <span className="brand-text">
        <span className={isDarkBg ? 'brand-home-light' : 'brand-home'}>Drive</span>
        <span className={isDarkBg ? 'brand-mech-sun' : 'brand-mech'}>Mechanic</span>
      </span>
    </Link>
  );
}
