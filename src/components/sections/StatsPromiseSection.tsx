import { DialogTrigger } from '@/components/ui/ActionTriggers';
import { ShieldCheckIcon } from '@/components/ui/Icons';
import { SITE_CONFIG } from '@/data/site';

export function StatsPromiseSection() {
  return (
    <>
      <section className="stats-section" aria-label="Company highlights and guarantees">
        <div className="container">
          <ul className="stats-grid">
            {SITE_CONFIG.stats.map((stat) => (
              <li key={stat.label} className="stat-item">
                <strong className="stat-value">
                  {stat.value.includes('★') ? (
                    <>
                      4.9 <span className="stat-star" aria-hidden="true">★</span>
                    </>
                  ) : (
                    stat.value
                  )}
                </strong>
                <span className="stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>

          <div className="promise-bar">
            <h2 className="promise-title">DriveMechanic promise</h2>
            <ul className="promise-list">
              <li>
                <ShieldCheckIcon className="icon-sm" />
                <span>30-day / 1,000-km warranty</span>
              </li>
              <li>
                <svg className="icon-sm" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M6 20v-2a6 6 0 0 1 12 0v2" />
                </svg>
                <span>Background-verified pros</span>
              </li>
              <li>
                <svg className="icon-sm" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
                <span>Genuine OEM/OES parts</span>
              </li>
              <li>
                <svg className="icon-sm" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                </svg>
                <span>18,000+ Ltr water saved</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="notice-strip">
        <div className="container notice-inner">
          <p>
            <svg className="icon-sm" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <strong>Zero inspection fee</strong> on approved repairs &nbsp;·&nbsp;{' '}
            <strong>No-Cost EMI</strong> available &nbsp;·&nbsp; Pay after satisfaction
          </p>
          <DialogTrigger dialog="report" className="notice-link">
            See sample inspection report →
          </DialogTrigger>
        </div>
      </div>
    </>
  );
}
