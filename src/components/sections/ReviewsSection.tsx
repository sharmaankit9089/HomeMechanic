import { CheckIcon } from '@/components/ui/Icons';
import { CUSTOMER_REVIEWS } from '@/data/reviews';
import { SITE_CONFIG } from '@/data/site';

export function ReviewsSection() {
  return (
    <section className="section section-lavender" id="reviews">
      <div className="container">
        <div className="section-head-center">
          <p className="eyebrow">OWNER REVIEWS</p>
          <h2 className="section-title">
            What Delhi NCR drivers <span>actually say.</span>
          </h2>
          <p className="section-desc">
            Real service stories from apartments, offices, and driveways across South Delhi, DLF
            Gurugram, Noida &amp; beyond.
          </p>
        </div>

        <div className="reviews-grid">
          {CUSTOMER_REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-top">
                <span className="quote-mark" aria-hidden="true">“</span>
                <span className="verified-pill">
                  <CheckIcon className="icon-xs" />
                  Verified
                </span>
              </div>
              <div className="review-stars" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </div>
              <p className="review-body">“{review.quote}”</p>
              <span className="review-service-tag">{review.serviceTag}</span>
              <div className="review-author">
                <span className="author-initials" aria-hidden="true">{review.initials}</span>
                <div>
                  <strong>{review.author}</strong>
                  <span>{review.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-summary">
          <div className="summary-google">
            <strong>{SITE_CONFIG.rating.value}</strong>
            <div>
              <span className="summary-stars" aria-label="4.9 out of 5 stars">★★★★★</span>
              <span>Average Customer Score</span>
            </div>
          </div>
          <span className="summary-divider" aria-hidden="true" />
          <div className="summary-trusted">
            <div className="avatar-stack" aria-hidden="true">
              <span>SM</span>
              <span>MK</span>
              <span>RV</span>
              <span>AD</span>
            </div>
            <span>
              Backed by <strong>25,000+ completed visits</strong> across Delhi NCR
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
