'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { ChevronDownIcon, PhoneIcon } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { SERVICE_CATEGORIES } from '@/data/services';
import { SITE_CONFIG } from '@/data/site';

export function SiteHeader() {
  const pathname = usePathname();
  const { openBooking } = useApp();
  const [isWide, setIsWide] = useState(true);
  const [svcOpen, setSvcOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const svcPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const checkFit = () => setIsWide(header.clientWidth >= 1060);
    const ro = new ResizeObserver(checkFit);
    ro.observe(header);
    checkFit();
    return () => ro.disconnect();
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (!menu || isWide) return;
    try {
      if (typeof menu.hidePopover === 'function') menu.hidePopover();
    } catch {
      /* ignore */
    }
  };

  const closeServices = () => {
    const el = svcPopoverRef.current;
    if (!el) return;
    try {
      if (typeof el.hidePopover === 'function') el.hidePopover();
    } catch {
      /* ignore */
    }
  };

  return (
    <header ref={headerRef} className={isWide ? 'site-header is-wide' : 'site-header'}>
      <div className="header-inner container">
        <div className="header-left">
          <BrandLogo variant="light" />
        </div>

        <nav className="site-nav" aria-label="Primary">
          <button
            type="button"
            className="menu-button"
            aria-controls="site-menu"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
          >
            <svg className="icon-md" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            {...(!isWide ? ({ popover: 'auto' } as Record<string, string>) : {})}
          >
            {SITE_CONFIG.navItems.map((item) => {
              const isServices = item.href === '/services';
              const isCurrent = item.href === pathname;

              if (isServices && isWide) {
                return (
                  <li key={item.href} className="nav-dropdown-wrap">
                    <button
                      type="button"
                      className="nav-link nav-dropdown-trigger"
                      aria-controls="services-dropdown"
                      aria-expanded={svcOpen}
                      aria-current={isCurrent ? 'page' : undefined}
                      popoverTarget="services-dropdown"
                    >
                      <span>Services</span>
                      <ChevronDownIcon className="icon-xs" />
                    </button>
                    <div
                      ref={svcPopoverRef}
                      id="services-dropdown"
                      className="services-popover"
                      onToggle={(e) => {
                        const evt = e.nativeEvent as Event & { newState?: string };
                        setSvcOpen(evt.newState === 'open');
                      }}
                      {...({ popover: 'auto' } as Record<string, string>)}
                    >
                      <p className="popover-title">6 Service Pages</p>
                      <div className="services-popover-list">
                        {SERVICE_CATEGORIES.map((svc) => (
                          <Link
                            key={svc.id}
                            href={`/booking/service-selection/${svc.slug}`}
                            className="services-popover-item"
                            onClick={closeServices}
                          >
                            <strong>{svc.title}</strong>
                            <span>{svc.etaMinutes} · Get Quote</span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/booking/service-selection"
                        className="services-popover-all"
                        onClick={closeServices}
                      >
                        Browse All Service Options →
                      </Link>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}

            <li className="menu-mobile-actions">
              <button
                type="button"
                className="btn btn-sun btn-full"
                onClick={() => {
                  closeMenu();
                  openBooking();
                }}
              >
                Get Quote
              </button>
              <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="btn btn-plum btn-full">
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline-plum btn-sm"
            onClick={() => openBooking()}
          >
            Get Quote
          </button>

          <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="header-support-link">
            <span className="header-support-icon" aria-hidden="true">
              <PhoneIcon className="icon-xs" />
            </span>
            <span>
              <span className="header-meta-label">Call Customer Support</span>
              <strong className="header-meta-value">{SITE_CONFIG.phoneDisplay}</strong>
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
