'use client';

import { useMemo, useState } from 'react';
import { CrownIcon, ShieldCheckIcon } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { CAR_BRAND_LIST, CAR_MODELS } from '@/data/cars';
import { calculatePackages, isLuxuryBrand } from '@/lib/pricing';
import type { EstimatorMode, FuelType } from '@/types';

function getTierTag(id: string, recommended?: boolean): string {
  if (recommended) return 'Most Popular';
  if (id === 'basic') return 'Essential';
  if (id === 'comprehensive') return 'All-Inclusive';
  if (id === 'tyres') return 'Quick Rescue';
  if (id === 'obd') return 'Pro Diagnostics';
  return 'Standard';
}

export function PriceEstimatorSection() {
  const { openBooking } = useApp();
  const [brand, setBrand] = useState<string>('BMW');
  const [model, setModel] = useState<string>(CAR_MODELS.BMW?.models[0] ?? '3 Series');
  const [fuel, setFuel] = useState<FuelType>('Petrol');
  const [mode, setMode] = useState<EstimatorMode>('periodic');

  const models = CAR_MODELS[brand]?.models ?? [];
  const luxury = isLuxuryBrand(brand);
  const packages = useMemo(() => calculatePackages(brand, fuel, mode), [brand, fuel, mode]);

  return (
    <section className="section section-lavender" id="pricing">
      <div className="container">
        <div className="section-head-row">
          <div>
            <p className="eyebrow">TAILORED QUOTES · ZERO HIDDEN FEES</p>
            <h2 className="section-title">Pick your car, get a custom quote.</h2>
            <p className="section-desc">
              Select your brand, model, and service tier — our team shares an itemized GST quote
              matched to your vehicle before any work begins.
            </p>
          </div>
          <button type="button" className="link-violet" onClick={() => openBooking()}>
            Full request form →
          </button>
        </div>

        <div className="estimator-card">
          <div className="estimator-controls">
            <div className="field-group">
              <label htmlFor="est-brand">Car Brand</label>
              <select
                id="est-brand"
                value={brand}
                onChange={(e) => {
                  const next = e.target.value;
                  setBrand(next);
                  setModel(CAR_MODELS[next]?.models[0] ?? '');
                }}
              >
                {CAR_BRAND_LIST.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="est-model">Model</label>
              <select id="est-model" value={model} onChange={(e) => setModel(e.target.value)}>
                {models.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="est-fuel">Fuel Type</label>
              <select
                id="est-fuel"
                value={fuel}
                onChange={(e) => setFuel(e.target.value as FuelType)}
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="CNG">CNG</option>
                <option value="Hybrid / EV">Hybrid / EV</option>
              </select>
            </div>

            <div className="field-group">
              <span className="field-label" id="est-mode-label">Package Type</span>
              <div className="segmented-toggle" role="group" aria-labelledby="est-mode-label">
                <button
                  type="button"
                  className={mode === 'periodic' ? 'seg-btn is-active' : 'seg-btn'}
                  aria-pressed={mode === 'periodic'}
                  onClick={() => setMode('periodic')}
                >
                  Periodic Service
                </button>
                <button
                  type="button"
                  className={mode === 'roadside' ? 'seg-btn is-active' : 'seg-btn'}
                  aria-pressed={mode === 'roadside'}
                  onClick={() => setMode('roadside')}
                >
                  Roadside Fix
                </button>
              </div>
            </div>
          </div>

          <div className="estimator-meta-bar">
            {luxury ? (
              <span className="savings-chip">
                <CrownIcon className="icon-xs" />
                Save up to 35–40% vs Authorized {brand} Dealership
              </span>
            ) : (
              <span className="savings-chip savings-chip-neutral">
                <ShieldCheckIcon className="icon-xs" />
                Includes Genuine OEM/OES Spares &amp; 30-Day Warranty
              </span>
            )}
            <span className="est-disclaimer">
              Exact itemized GST quote shared digitally before work begins
            </span>
          </div>

          <div className="estimator-results" aria-live="polite">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className={pkg.recommended ? 'price-pkg-card is-recommended' : 'price-pkg-card'}
              >
                <div>
                  <span className={pkg.recommended ? 'pkg-badge' : 'pkg-badge pkg-badge-soft'}>
                    {getTierTag(pkg.id, pkg.recommended)}
                  </span>
                  <h3 className="pkg-name">{pkg.name}</h3>
                  <p className="pkg-meta">
                    {brand} {model} · {pkg.timeLabel}
                  </p>
                  <p className="pkg-price quote-display">
                    Get Quote
                    <span>VIN-matched</span>
                  </p>
                  <ul className="pkg-list">
                    {pkg.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className={pkg.recommended ? 'btn btn-plum btn-full' : 'btn btn-outline-plum btn-full'}
                  onClick={() =>
                    openBooking({
                      service: pkg.bookingService,
                      mode: pkg.id === 'comprehensive' ? 'workshop' : 'doorstep',
                      brand,
                      model,
                      fuel,
                      packageName: pkg.name,
                      packageTime: pkg.timeLabel,
                      packageItems: pkg.items,
                      startStep: 3,
                    })
                  }
                >
                  Get {pkg.name.split(' ')[0]} Quote ↗
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
