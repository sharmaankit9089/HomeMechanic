'use client';

import Link from 'next/link';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PhoneIcon } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { SERVICE_HUBS } from '@/data/hubs';
import { SERVICE_CATEGORIES } from '@/data/services';
import { DEFAULT_WA_URL, SITE_CONFIG } from '@/data/site';

export function SiteFooter() {
  const { openDialog } = useApp();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="hm-footer-grid">
          <div className="footer-brand-col">
            <BrandLogo variant="dark" />
            <p className="footer-blurb">
              Your neighbourhood workshop — minus the queue. Reserve certified mechanics for your
              home driveway or book a dedicated bay in Gurugram with transparent digital billing.
            </p>
            <div className="footer-contact-pills">
              <a href={`tel:${SITE_CONFIG.phoneNumber}`} className="footer-phone-pill">
                <PhoneIcon className="icon-xs" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={DEFAULT_WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-wa-pill"
              >
                WhatsApp
              </a>
            </div>
            <p className="footer-email">
              <a href={`mailto:${SITE_CONFIG.supportEmail}`}>{SITE_CONFIG.supportEmail}</a>
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigate</h3>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/booking/service-selection">Book Appointment</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/how-it-works">How We Work</Link></li>
              <li><Link href="/partnership">Our Partners</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-links">
              {SERVICE_CATEGORIES.map((svc) => (
                <li key={svc.id}>
                  <Link href={`/booking/service-selection/${svc.slug}`}>
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Service Areas</h3>
            <ul className="footer-links">
              {SERVICE_HUBS.map((hub) => (
                <li key={hub.slug}>
                  <Link href={`/areas/${hub.slug}`}>Car Service {hub.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Support</h3>
            <ul className="footer-links">
              <li><Link href="/#faq">FAQ’s</Link></li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => openDialog('callback')}>
                  Help Desk
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => openDialog('callback')}>
                  Contact us
                </button>
              </li>
              <li>
                <button type="button" className="footer-link-btn" onClick={() => openDialog('report')}>
                  Sample Report
                </button>
              </li>
              <li><Link href="/services">Extended Warranty</Link></li>
              <li><Link href="/#faq">Cancellation &amp; Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact</h3>
            <address className="footer-address">
              <strong>{SITE_CONFIG.hqAddress.label}</strong>
              <br />
              {SITE_CONFIG.hqAddress.streetAddress},
              <br />
              {SITE_CONFIG.hqAddress.addressLocality} – {SITE_CONFIG.hqAddress.postalCode}
              <br />
              <br />
              <strong>{SITE_CONFIG.workshopAddress.label}</strong>
              <br />
              Sector 61, Gurugram – {SITE_CONFIG.workshopAddress.postalCode}
              <br />
              <br />
              <strong>Service Hours</strong>
              <br />
              <span>{SITE_CONFIG.hoursLabel}</span>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            ©2026 Home-Mechanic. All rights reserved. {SITE_CONFIG.legalName}
          </p>
          <div className="footer-legal">
            <Link href="/#faq">Privacy Policy</Link>
            <Link href="/#faq">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
