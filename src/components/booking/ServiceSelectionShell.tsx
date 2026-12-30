'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CheckIcon, CrownIcon, ServiceGlyph } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { CAR_BRAND_LIST, CAR_MODELS } from '@/data/cars';
import { calculateItemPrice, SERVICE_CATALOG } from '@/data/serviceCatalog';
import { isLuxuryBrand } from '@/lib/pricing';
import type { FuelType, ServiceCatalogItem, ServiceCategoryPageData } from '@/types';

interface CategoryTabsProps {
  activeSlug: string;
}

export function ServiceCategoryTabs({ activeSlug }: CategoryTabsProps) {
  return (
    <nav className="booking-tabs-wrap" aria-label="Service categories">
      <div className="container booking-tabs-scroll">
        <Link
          href="/booking/service-selection"
          className={activeSlug === 'all' ? 'booking-tab is-active' : 'booking-tab'}
          aria-current={activeSlug === 'all' ? 'page' : undefined}
        >
          All Categories (6)
        </Link>
        {SERVICE_CATALOG.map((cat) => (
          <Link
            key={cat.slug}
            href={`/booking/service-selection/${cat.slug}`}
            className={activeSlug === cat.slug ? 'booking-tab is-active' : 'booking-tab'}
            aria-current={activeSlug === cat.slug ? 'page' : undefined}
          >
            {cat.shortTitle}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function VehicleSelectorBar() {
  const { selectedVehicle, setSelectedVehicle } = useApp();
  const models = CAR_MODELS[selectedVehicle.brand]?.models ?? [];
  const luxury = isLuxuryBrand(selectedVehicle.brand);

  return (
    <div className="vehicle-bar">
      <div className="vehicle-bar-fields">
        <div className="field-group">
          <label htmlFor="sel-brand">Brand</label>
          <select
            id="sel-brand"
            value={selectedVehicle.brand}
            onChange={(e) => {
              const nextBrand = e.target.value;
              setSelectedVehicle({
                brand: nextBrand,
                model: CAR_MODELS[nextBrand]?.models[0] ?? '',
                fuel: selectedVehicle.fuel,
              });
            }}
          >
            {CAR_BRAND_LIST.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sel-model">Model</label>
          <select
            id="sel-model"
            value={selectedVehicle.model}
            onChange={(e) =>
              setSelectedVehicle({ ...selectedVehicle, model: e.target.value })
            }
          >
            {models.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sel-fuel">Fuel</label>
          <select
            id="sel-fuel"
            value={selectedVehicle.fuel}
            onChange={(e) =>
              setSelectedVehicle({ ...selectedVehicle, fuel: e.target.value as FuelType })
            }
          >
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="CNG">CNG</option>
            <option value="Hybrid / EV">Hybrid / EV</option>
          </select>
        </div>
      </div>

      <div className="vehicle-bar-meta">
        {luxury ? (
          <span className="savings-chip">
            <CrownIcon className="icon-xs" />
            Save 35–40% vs {selectedVehicle.brand} Dealer
          </span>
        ) : (
          <span className="vehicle-active-tag">
            Custom quote for <strong>{selectedVehicle.brand} {selectedVehicle.model}</strong> ({selectedVehicle.fuel})
          </span>
        )}
      </div>
    </div>
  );
}

export function ServiceCartBar() {
  const { cart, removeFromCart, clearCart, openBookingFromCart } = useApp();
  const [expanded, setExpanded] = useState(false);

  if (cart.length === 0) return null;

  return (
    <div className="cart-float-bar" role="region" aria-label="Selected services quote list">
      <div className="container cart-float-inner">
        <div className="cart-summary-left">
          <button
            type="button"
            className="cart-toggle-btn"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            <span className="cart-count-pill">{cart.length}</span>
            <strong>{cart.length === 1 ? '1 service' : `${cart.length} services`} selected</strong>
            <span className="cart-total-inline">· Free Quote</span>
          </button>
          {expanded ? (
            <ul className="cart-mini-list">
              {cart.map((item) => (
                <li key={item.id}>
                  <span>{item.name} · {item.duration}</span>
                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="cart-float-actions">
          <button type="button" className="cart-clear-btn" onClick={clearCart}>
            Clear
          </button>
          <button type="button" className="btn btn-sun btn-sm" onClick={openBookingFromCart}>
            Get Quote for {cart.length} {cart.length === 1 ? 'Service' : 'Services'} →
          </button>
        </div>
      </div>
    </div>
  );
}

function getModeLabel(mode: ServiceCatalogItem['mode']): string {
  if (mode === 'doorstep') return 'Doorstep Van';
  if (mode === 'workshop') return 'Workshop Bay';
  return 'Doorstep / Workshop';
}

export function ServiceCategoryDetailView({ category }: { category: ServiceCategoryPageData }) {
  const { selectedVehicle, isInCart, addToCart, removeFromCart, openBooking } = useApp();
  const [modeFilter, setModeFilter] = useState<'all' | 'doorstep' | 'workshop'>('all');

  const filteredItems = category.items.filter((item) => {
    if (modeFilter === 'all') return true;
    return item.mode === modeFilter || item.mode === 'both';
  });

  return (
    <section className="section">
      <div className="container">
        <VehicleSelectorBar />

        <div className="catalog-filter-row">
          <div className="filter-pills" role="group" aria-label="Filter by service location">
            <button
              type="button"
              className={modeFilter === 'all' ? 'filter-pill is-active' : 'filter-pill'}
              aria-pressed={modeFilter === 'all'}
              onClick={() => setModeFilter('all')}
            >
              All ({category.items.length})
            </button>
            <button
              type="button"
              className={modeFilter === 'doorstep' ? 'filter-pill is-active' : 'filter-pill'}
              aria-pressed={modeFilter === 'doorstep'}
              onClick={() => setModeFilter('doorstep')}
            >
              Doorstep Van
            </button>
            <button
              type="button"
              className={modeFilter === 'workshop' ? 'filter-pill is-active' : 'filter-pill'}
              aria-pressed={modeFilter === 'workshop'}
              onClick={() => setModeFilter('workshop')}
            >
              Workshop Bay
            </button>
          </div>
          <span className="est-disclaimer">
            Add multiple services across categories for a single combined quote
          </span>
        </div>

        <div className="catalog-items-grid">
          {filteredItems.map((item) => {
            const internalPrice = calculateItemPrice(
              item,
              selectedVehicle.brand,
              selectedVehicle.fuel
            );
            const added = isInCart(item.id);
            return (
              <article
                key={item.id}
                className={item.popular ? 'catalog-item-card is-popular' : 'catalog-item-card'}
              >
                <div>
                  <div className="catalog-card-badges">
                    {item.popular ? <span className="pkg-badge">Most Booked</span> : null}
                    <span className={item.mode === 'workshop' ? 'mode-badge mode-ws' : 'mode-badge'}>
                      {getModeLabel(item.mode)}
                    </span>
                    <span className="warranty-badge">{item.warranty}</span>
                  </div>

                  <h2 className="catalog-item-title">{item.name}</h2>
                  <p className="catalog-item-desc">{item.shortDesc}</p>

                  <div className="catalog-price-row">
                    <strong className="quote-row-label">Get Quote</strong>
                    <span>{item.duration}</span>
                  </div>

                  <ul className="pkg-list">
                    {item.inclusions.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                </div>

                <div className="catalog-card-actions">
                  <button
                    type="button"
                    className={added ? 'btn btn-emerald btn-sm' : 'btn btn-outline-plum btn-sm'}
                    aria-pressed={added}
                    onClick={() => {
                      if (added) {
                        removeFromCart(item.id);
                      } else {
                        addToCart({
                          id: item.id,
                          categorySlug: item.categorySlug,
                          name: item.name,
                          unitPrice: internalPrice,
                          duration: item.duration,
                          mode: item.mode,
                        });
                      }
                    }}
                  >
                    {added ? (
                      <>
                        <CheckIcon className="icon-xs" />
                        Added
                      </>
                    ) : (
                      '+ Add to Quote'
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-plum btn-sm"
                    onClick={() =>
                      openBooking({
                        service: category.title,
                        mode: item.mode === 'workshop' ? 'workshop' : 'doorstep',
                        brand: selectedVehicle.brand,
                        model: selectedVehicle.model,
                        fuel: selectedVehicle.fuel,
                        packageName: item.name,
                        packageTime: `${item.duration} · ${getModeLabel(item.mode)}`,
                        packageItems: item.inclusions,
                        startStep: 3,
                      })
                    }
                  >
                    Get Quote ↗
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ServiceSelectionHubView() {
  return (
    <section className="section">
      <div className="container">
        <VehicleSelectorBar />

        <div className="hub-category-grid">
          {SERVICE_CATALOG.map((cat) => (
            <article key={cat.slug} className={`hub-cat-card ${cat.pastelClass}`}>
              <div>
                <div className="pastel-card-top">
                  <span className="service-icon" aria-hidden="true">
                    <ServiceGlyph name={cat.icon} />
                  </span>
                  <span className="mini-price">{cat.items.length} options · Get Quote</span>
                </div>
                <h2>{cat.title}</h2>
                <p>{cat.description}</p>
                <ul className="hub-cat-preview-list">
                  {cat.items.slice(0, 4).map((item) => (
                    <li key={item.id}>
                      <span>{item.name}</span>
                      <strong>Quote</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/booking/service-selection/${cat.slug}`}
                className="btn btn-plum btn-full"
              >
                View {cat.items.length} {cat.shortTitle} Options →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
