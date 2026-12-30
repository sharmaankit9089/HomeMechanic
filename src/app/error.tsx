'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="status-page container">
      <p className="eyebrow eyebrow-sos">SOMETHING WENT WRONG</p>
      <h1>We hit an unexpected snag.</h1>
      <p>Please try again, or reach our roadside support team directly if it’s urgent.</p>
      <div className="status-actions">
        <button type="button" className="btn btn-sun" onClick={() => reset()}>
          Try Again
        </button>
        <Link href="/" className="btn btn-outline-plum">
          Go Home
        </Link>
      </div>
    </section>
  );
}
