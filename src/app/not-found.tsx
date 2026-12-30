import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="status-page container">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>Wrong turn — we couldn’t find that page.</h1>
      <p>
        The route you opened doesn’t exist or may have moved. Head back home or explore our
        doorstep car services across Delhi NCR.
      </p>
      <div className="status-actions">
        <Link href="/" className="btn btn-sun">
          Back to Home →
        </Link>
        <Link href="/services" className="btn btn-outline-plum">
          View Services
        </Link>
      </div>
    </section>
  );
}
