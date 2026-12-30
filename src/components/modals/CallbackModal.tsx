'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ModalDialog } from '@/components/ui/ModalDialog';
import { useApp } from '@/context/AppContext';
import { SITE_CONFIG } from '@/data/site';

export function CallbackModal() {
  const { activeDialog, closeDialog, announce } = useApp();
  const isOpen = activeDialog === 'callback';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [timeSlot, setTimeSlot] = useState('Right now (within 5 mins)');
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState({ name: false, phone: false });

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setTouched({ name: false, phone: false });
  }, [isOpen]);

  const nameInvalid = touched.name && name.trim().length < 2;
  const phoneValid = /^[6-9][0-9]{9}$/.test(phone.trim());
  const phoneInvalid = touched.phone && !phoneValid;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, phone: true });
    if (name.trim().length < 2 || !phoneValid) {
      announce('Please enter your name and valid 10-digit mobile number.');
      return;
    }
    setSubmitted(true);
    announce('Callback scheduled successfully.');
  };

  return (
    <ModalDialog open={isOpen} onClose={closeDialog} titleId="callback-title" size="sm">
      <div className="modal-head">
        <div>
          <p className="eyebrow">SENIOR SERVICE ADVISOR</p>
          <h2 id="callback-title">Talk to a service expert</h2>
        </div>
        <button
          type="button"
          className="modal-close"
          onClick={closeDialog}
          aria-label="Close callback form"
        >
          ×
        </button>
      </div>

      {submitted ? (
        <div className="success-inline">
          <strong>Callback scheduled!</strong>
          <p>Our senior advisor will call +91 {phone} ({timeSlot}).</p>
          <button type="button" className="btn btn-plum btn-sm" onClick={closeDialog}>
            Close
          </button>
        </div>
      ) : (
        <form className="stacked-form" onSubmit={handleSubmit} noValidate>
          <div className="field-group">
            <label htmlFor="cb-name">Your Name</label>
            <input
              id="cb-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              autoComplete="name"
              aria-invalid={nameInvalid}
              className={nameInvalid ? 'field-invalid' : undefined}
            />
            {nameInvalid ? (
              <div className="error-msg-visible">
                <span role="img" aria-label="Error">!</span> Please enter your name.
              </div>
            ) : null}
          </div>

          <div className="field-group">
            <label htmlFor="cb-phone">Mobile Number (+91)</label>
            <span id="cb-phone-hint" className="hint">We’ll call back within 5 minutes during service hours</span>
            <input
              id="cb-phone"
              type="tel"
              required
              maxLength={10}
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
              autoComplete="tel-national"
              aria-describedby="cb-phone-hint"
              aria-invalid={phoneInvalid}
              className={phoneInvalid ? 'field-invalid' : undefined}
            />
            {phoneInvalid ? (
              <div className="error-msg-visible">
                <span role="img" aria-label="Error">!</span> Enter a valid 10-digit Indian mobile number.
              </div>
            ) : null}
          </div>

          <div className="field-group">
            <label htmlFor="cb-time">Preferred Callback Time</label>
            <select id="cb-time" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              <option>Right now (within 5 mins)</option>
              <option>10:00 AM – 12:00 PM</option>
              <option>12:00 PM – 2:00 PM</option>
              <option>2:00 PM – 4:00 PM</option>
              <option>4:00 PM – 6:30 PM</option>
            </select>
          </div>

          <button type="submit" className="btn btn-sun btn-full">
            Request a Callback →
          </button>
          <p className="modal-alt-link">
            Or call directly: <a href={`tel:${SITE_CONFIG.phoneNumber}`}>{SITE_CONFIG.phoneDisplay}</a>
          </p>
        </form>
      )}
    </ModalDialog>
  );
}
