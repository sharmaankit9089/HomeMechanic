'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { getHubByName, SERVICE_HUBS } from '@/data/hubs';

export function CoverageMapSection() {
  const { activeCity, setActiveCity } = useApp();
  const currentHub = getHubByName(activeCity) ?? SERVICE_HUBS[0]!;

  return (
    <section className="section" id="coverage">
      <div className="container coverage-grid">
        <div className="coverage-copy">
          <p className="eyebrow">COVERAGE NETWORK</p>
          <h2 className="section-title">
            Roadside help, <span>across Delhi NCR.</span>
          </h2>
          <p className="section-desc">
            From Greater Kailash &amp; South Delhi to Gurugram, Noida and expressways — tap any hub
            to check live van availability and average arrival time.
          </p>

          <div className="hub-chips" role="group" aria-label="Delhi NCR service hubs">
            {SERVICE_HUBS.map((hub) => {
              const isActive = hub.name === currentHub.name;
              return (
                <button
                  key={hub.slug}
                  type="button"
                  className={isActive ? 'hub-chip is-active' : 'hub-chip'}
                  aria-pressed={isActive}
                  onClick={() => setActiveCity(hub.name)}
                >
                  {hub.name}
                </button>
              );
            })}
          </div>

          <div className="expanding-note">
            <span className="expanding-dot" aria-hidden="true" />
            <span>
              Expanding beyond Delhi NCR. <strong>Chandigarh, Jaipur &amp; Lucknow</strong>{' '}
              launching soon.
            </span>
          </div>
        </div>

        <div className="coverage-map-card">
          <svg
            className="ncr-map-svg"
            viewBox="0 0 520 380"
            role="img"
            aria-label="Interactive coverage map of Delhi NCR highlighting DriveMechanic hubs"
          >
            <rect width="520" height="380" rx="18" fill="#F6F2FC" />
            <circle cx="255" cy="185" r="155" fill="none" stroke="#EAE5EF" strokeWidth="1.5" strokeDasharray="5 7" />
            <circle cx="255" cy="185" r="105" fill="none" stroke="#DDD4EE" strokeWidth="1.5" strokeDasharray="5 7" />
            <circle cx="255" cy="185" r="55" fill="#EDE5FC" fillOpacity="0.55" stroke="#CFC1EB" strokeWidth="1.2" />

            <path d="M40 310 Q 170 230, 260 175 T 470 95" fill="none" stroke="#D5C8ED" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 75 Q 230 140, 285 215 T 430 330" fill="none" stroke="#D5C8ED" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M250 185 L 365 205 L 445 270" fill="none" stroke="#E0D5F3" strokeWidth="3" strokeDasharray="6 4" />
            <path d="M150 265 L 250 185 L 235 80" fill="none" stroke="#E0D5F3" strokeWidth="2.5" />

            <text x="48" y="346" fill="#7B728E" fontSize="11" fontWeight="600">NH48 Corridor</text>
            <text x="415" y="168" fill="#7B728E" fontSize="10.5" fontWeight="600">DND Flyway</text>

            <g>
              {SERVICE_HUBS.map((hub) => {
                const isSelected = hub.name === currentHub.name;
                return (
                  <g
                    key={hub.slug}
                    className="map-pin"
                    tabIndex={0}
                    role="button"
                    aria-label={`${hub.name}, ${hub.eta}`}
                    onClick={() => setActiveCity(hub.name)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCity(hub.name);
                      }
                    }}
                  >
                    {isSelected ? (
                      <circle cx={hub.x} cy={hub.y} r="22" fill="#FFCF54" fillOpacity="0.45" />
                    ) : null}
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={isSelected ? '9' : '6'}
                      fill={isSelected ? '#291744' : '#6233AD'}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <text
                      x={hub.x}
                      y={hub.y + hub.labelOffsetY}
                      textAnchor="middle"
                      fontSize={isSelected ? '12.5' : '10.5'}
                      fontWeight={isSelected ? '800' : '600'}
                      fill={isSelected ? '#291744' : '#4A4159'}
                    >
                      {hub.name}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          <div className="map-info-bar" aria-live="polite">
            <div>
              <strong>{currentHub.name}</strong>
              <span>
                {currentHub.mechanics} verified mechanics · {currentHub.note}{' '}
                <Link href={`/areas/${currentHub.slug}`} className="hub-seo-link">
                  View hub page →
                </Link>
              </span>
            </div>
            <span className="map-eta-pill">{currentHub.eta}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
