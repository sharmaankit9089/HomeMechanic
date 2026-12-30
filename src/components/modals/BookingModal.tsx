'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ModalDialog } from '@/components/ui/ModalDialog';
import { useApp } from '@/context/AppContext';
import { CAR_BRAND_LIST, CAR_MODELS } from '@/data/cars';
import { SERVICE_HUBS } from '@/data/hubs';
import { BOOKING_ISSUES } from '@/data/services';
import { buildWhatsAppUrl } from '@/data/site';
import type { FuelType, ServiceMode } from '@/types';

type WizardStep = 1 | 2 | 3 | 'success';

interface SelectedPackageInfo {
  name: string;
  time?: string;
  items?: readonly string[];
}

export function BookingModal() {
  const { activeDialog, closeDialog, bookingPrefill, activeCity, announce } = useApp();
  const isOpen = activeDialog === 'booking';

  const [step, setStep] = useState<WizardStep>(1);
  const [mode, setMode] = useState<ServiceMode>('doorstep');
  const [brand, setBrand] = useState<string>('Hyundai');
  const [model, setModel] = useState<string>(CAR_MODELS.Hyundai?.models[0] ?? 'Creta');
  const [fuel, setFuel] = useState<FuelType>('Petrol');
  const [reg, setReg] = useState<string>('');
  const [service, setService] = useState<string>(BOOKING_ISSUES[0]);
  const [selectedPkg, setSelectedPkg] = useState<SelectedPackageInfo | null>(null);
  const [notes, setNotes] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [city, setCity] = useState<string>(activeCity);
  const [slot, setSlot] = useState<string>('ASAP (15–25 min Emergency)');
  const [refCode, setRefCode] = useState<string>('');
  const [touched, setTouched] = useState<{ name: boolean; phone: boolean }>({
    name: false,
    phone: false,
  });

  useEffect(() => {
    if (!isOpen) return;
    setStep(bookingPrefill.startStep ?? 1);
    setCity(activeCity);
    setTouched({ name: false, phone: false });

    setMode(bookingPrefill.mode ?? 'doorstep');

    if (bookingPrefill.service && (BOOKING_ISSUES as readonly string[]).includes(bookingPrefill.service)) {
      setService(bookingPrefill.service);
    }

    if (bookingPrefill.packageName) {
      setSelectedPkg({
        name: bookingPrefill.packageName,
        time: bookingPrefill.packageTime,
        items: bookingPrefill.packageItems,
      });
    } else {
      setSelectedPkg(null);
    }

    if (bookingPrefill.brand && CAR_MODELS[bookingPrefill.brand]) {
      setBrand(bookingPrefill.brand);
      const models = CAR_MODELS[bookingPrefill.brand]?.models ?? [];
      setModel(
        bookingPrefill.model && models.includes(bookingPrefill.model)
          ? bookingPrefill.model
          : models[0] ?? ''
      );
    }
    if (bookingPrefill.fuel) setFuel(bookingPrefill.fuel);
  }, [isOpen, bookingPrefill, activeCity]);

  const models = CAR_MODELS[brand]?.models ?? [];
  const nameInvalid = touched.name && name.trim().length < 2;
  const phoneValid = /^[6-9][0-9]{9}$/.test(phone.trim());
  const phoneInvalid = touched.phone && !phoneValid;

  const displayServiceTitle = selectedPkg ? selectedPkg.name : service;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, phone: true });
    if (name.trim().length < 2 || !phoneValid) {
      announce('Please fix the highlighted fields to request your quote.');
      return;
    }

    const generated = `DM-${Math.floor(100000 + Math.random() * 899999)}`;
    setRefCode(generated);
    setStep('success');
    announce(`Quote request confirmed for ${displayServiceTitle}. Reference ${generated}.`);
  };

  const waConfirmUrl = buildWhatsAppUrl(
    `Hi DriveMechanic, quote ref ${refCode} for ${brand} ${model} (${fuel}) — ${displayServiceTitle} [${
      mode === 'workshop' ? 'Workshop Bay' : 'Doorstep Van'
    }] in ${city}. Preferred slot: ${slot}. Please share the exact quote.`
  );

  return (
    <ModalDialog open={isOpen} onClose={closeDialog} titleId="booking-dialog-title">
      <div className="modal-head">
        <div>
          <p className="eyebrow">
            {selectedPkg ? 'FREE QUOTE REQUEST' : 'DRIVEMECHANIC QUOTE'}
          </p>
          <h2 id="booking-dialog-title">
            {selectedPkg ? `Get Quote · ${selectedPkg.name}` : 'Request a quote in 3 steps'}
          </h2>
        </div>
        <button
          type="button"
          className="modal-close"
          onClick={closeDialog}
          aria-label="Close quote wizard"
        >
          ×
        </button>
      </div>

      <div className="wizard-steps" aria-label="Quote request progress">
        {([1, 2, 3] as const).map((n) => (
          <span
            key={n}
            className={`wizard-step ${
              step === n ? 'is-active' : step === 'success' || (typeof step === 'number' && n < step) ? 'is-done' : ''
            }`}
          >
            {n === 1 ? '1. Car & Mode' : n === 2 ? '2. Service' : '3. Details'}
          </span>
        ))}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {step === 1 ? (
          <div key="pane-1" className="wizard-pane">
            <div className="mode-cards" role="radiogroup" aria-label="Service mode">
              <label className="mode-card">
                <input
                  type="radio"
                  name="serviceMode"
                  checked={mode === 'doorstep'}
                  onChange={() => setMode('doorstep')}
                />
                <span className="mode-card-body">
                  <strong>Doorstep Mobile Van</strong>
                  <span>Mechanic comes to your home, office or driveway</span>
                </span>
              </label>
              <label className="mode-card">
                <input
                  type="radio"
                  name="serviceMode"
                  checked={mode === 'workshop'}
                  onChange={() => setMode('workshop')}
                />
                <span className="mode-card-body">
                  <strong>Legacy Workshop Bay</strong>
                  <span>Sector 61, Gurugram (major repairs &amp; paint)</span>
                </span>
              </label>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="book-brand">Car Brand</label>
                <select
                  id="book-brand"
                  value={brand}
                  onChange={(e) => {
                    const next = e.target.value;
                    setBrand(next);
                    setModel(CAR_MODELS[next]?.models[0] ?? '');
                    setSelectedPkg(null);
                  }}
                >
                  {CAR_BRAND_LIST.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="book-model">Car Model</label>
                <select id="book-model" value={model} onChange={(e) => setModel(e.target.value)}>
                  {models.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="book-fuel">Fuel Type</label>
                <select
                  id="book-fuel"
                  value={fuel}
                  onChange={(e) => {
                    setFuel(e.target.value as FuelType);
                    setSelectedPkg(null);
                  }}
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="CNG">CNG</option>
                  <option value="Hybrid / EV">Hybrid / EV</option>
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="book-reg">
                  Reg. Number <span className="opt">(optional)</span>
                </label>
                <span id="book-reg-hint" className="hint">Example: DL-01-AB-1234</span>
                <input
                  id="book-reg"
                  type="text"
                  value={reg}
                  onChange={(e) => setReg(e.target.value)}
                  placeholder="DL-01-AB-1234"
                  aria-describedby="book-reg-hint"
                  autoComplete="off"
                />
              </div>
            </div>

            <button
              key="btn-step-1-next"
              type="button"
              className="btn btn-plum btn-full"
              onClick={() => setStep(2)}
            >
              Continue to Service →
            </button>
          </div>
        ) : step === 2 ? (
          <div key="pane-2" className="wizard-pane">
            <p className="pane-label">Select service or issue</p>
            <div className="issue-chip-grid">
              {BOOKING_ISSUES.map((issue) => (
                <button
                  key={issue}
                  type="button"
                  className={!selectedPkg && service === issue ? 'issue-opt-btn is-selected' : 'issue-opt-btn'}
                  aria-pressed={!selectedPkg && service === issue}
                  onClick={() => {
                    setSelectedPkg(null);
                    setService(issue);
                  }}
                >
                  {issue}
                </button>
              ))}
            </div>
            <div className="field-group">
              <label htmlFor="book-notes">
                Extra details <span className="opt">(optional)</span>
              </label>
              <input
                id="book-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Car parked in basement B2, need quote for brake pads"
              />
            </div>
            <div className="split-actions">
              <button key="btn-step-2-back" type="button" className="btn btn-outline-plum" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button key="btn-step-2-next" type="button" className="btn btn-plum" onClick={() => setStep(3)}>
                Enter Contact Details →
              </button>
            </div>
          </div>
        ) : step === 3 ? (
          <div key="pane-3" className="wizard-pane">
            {selectedPkg ? (
              <div className="selected-pkg-banner">
                <div className="selected-pkg-top">
                  <div>
                    <strong>{selectedPkg.name}</strong>
                    <span>
                      {brand} {model} ({fuel})
                      {selectedPkg.time ? ` · ${selectedPkg.time}` : ''}
                    </span>
                  </div>
                  <strong className="selected-pkg-price">Get Quote</strong>
                </div>
                {selectedPkg.items && selectedPkg.items.length > 0 ? (
                  <ul className="selected-pkg-items">
                    {selectedPkg.items.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : (
              <div className="booking-summary-box">
                <strong>Summary:</strong> {service} for <strong>{brand} {model}</strong>
                <br />
                <span>
                  Mode: {mode === 'workshop' ? 'Legacy Workshop Bay (Sec 61, Gurugram)' : 'Doorstep Mobile Van'} · Fuel: {fuel}
                </span>
              </div>
            )}

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="book-name">Your Name</label>
                <span className="hint">Name for your quote &amp; job card</span>
                <input
                  id="book-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                  autoComplete="name"
                  aria-invalid={nameInvalid}
                  aria-describedby={nameInvalid ? 'book-name-error' : undefined}
                  className={nameInvalid ? 'field-invalid' : undefined}
                />
                {nameInvalid ? (
                  <div id="book-name-error" className="error-msg-visible">
                    <span role="img" aria-label="Error">!</span> Please enter your full name.
                  </div>
                ) : null}
              </div>
              <div className="field-group">
                <label htmlFor="book-phone">Mobile Number (+91)</label>
                <span id="book-phone-hint" className="hint">10-digit Indian mobile number</span>
                <input
                  id="book-phone"
                  type="tel"
                  required
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                  autoComplete="tel-national"
                  aria-invalid={phoneInvalid}
                  aria-describedby={phoneInvalid ? 'book-phone-hint book-phone-error' : 'book-phone-hint'}
                  className={phoneInvalid ? 'field-invalid' : undefined}
                />
                {phoneInvalid ? (
                  <div id="book-phone-error" className="error-msg-visible">
                    <span role="img" aria-label="Error">!</span> Enter a valid 10-digit mobile number starting with 6–9.
                  </div>
                ) : null}
              </div>
            </div>

            <div className="form-row-2">
              <div className="field-group">
                <label htmlFor="book-city">Location / Hub</label>
                <select id="book-city" value={city} onChange={(e) => setCity(e.target.value)}>
                  {SERVICE_HUBS.map((h) => (
                    <option key={h.slug} value={h.name}>{h.name}</option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="book-slot">Preferred Slot</label>
                <select id="book-slot" value={slot} onChange={(e) => setSlot(e.target.value)}>
                  <option value="ASAP (15–25 min Emergency)">ASAP · Urgent Dispatch</option>
                  <option value="Today, 11:00 AM – 1:00 PM">Today · 11:00 AM – 1:00 PM</option>
                  <option value="Today, 2:00 PM – 4:00 PM">Today · 2:00 PM – 4:00 PM</option>
                  <option value="Today, 4:30 PM – 6:30 PM">Today · 4:30 PM – 6:30 PM</option>
                  <option value="Tomorrow, 10:00 AM – 12:00 PM">Tomorrow · 10:00 AM – 12:00 PM</option>
                </select>
              </div>
            </div>

            <div className="split-actions">
              <button key="btn-step-3-back" type="button" className="btn btn-outline-plum" onClick={() => setStep(selectedPkg ? 1 : 2)}>
                {selectedPkg ? '← Edit Car / Mode' : '← Back'}
              </button>
              <button key="btn-step-3-submit" type="submit" className="btn btn-sun">
                Request Free Quote →
              </button>
            </div>
          </div>
        ) : (
          <div key="pane-success" className="success-card">
            <div className="success-icon" aria-hidden="true">✓</div>
            <h3>Quote request received!</h3>
            <p>
              Thank you, {name}! Your reference is <strong>{refCode}</strong>. Our advisor will
              share a tailored GST quote for your vehicle on +91 {phone}.
            </p>
            <div className="success-meta">
              <strong>Selected:</strong> {displayServiceTitle}
              <br />
              <strong>Car:</strong> {brand} {model} ({fuel})
              <br />
              <strong>Mode:</strong> {mode === 'workshop' ? 'Legacy Workshop Bay (Sec 61, Gurugram)' : 'Doorstep Mobile Van'}
              <br />
              <strong>Hub:</strong> {city} · <strong>Slot:</strong> {slot}
            </div>
            <div className="split-actions">
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-emerald"
              >
                Get Quote on WhatsApp
              </a>
              <button type="button" className="btn btn-outline-plum" onClick={closeDialog}>
                Done
              </button>
            </div>
          </div>
        )}
      </form>
    </ModalDialog>
  );
}
