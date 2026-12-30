'use client';

import { useState, type FormEvent } from 'react';
import { useApp } from '@/context/AppContext';

export function PartnerInquiryForm() {
  const { announce } = useApp();
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('Corporate Fleet');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[6-9][0-9]{9}$/.test(phone.trim())) {
      setError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
    announce('Partnership request submitted.');
  };

  if (submitted) {
    return (
      <div className="pillar-card success-inline">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h3>Partnership inquiry received!</h3>
        <p>Our partnerships team will reach out to <strong>+91 {phone}</strong> regarding <strong>{type}</strong>.</p>
      </div>
    );
  }

  return (
    <form className="pillar-card stacked-form" onSubmit={handleSubmit} noValidate>
      <h3>Become a Home Mechanic Partner</h3>
      <div className="form-row-2">
        <div className="field-group">
          <label htmlFor="p-company">Organization / RWA / Garage</label>
          <input id="p-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. DLF Camellias RWA" />
        </div>
        <div className="field-group">
          <label htmlFor="p-type">Partnership Type</label>
          <select id="p-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option>Corporate Fleet</option>
            <option>Residential Society / RWA</option>
            <option>OEM Spares Supplier</option>
            <option>Workshop Network Partner</option>
          </select>
        </div>
      </div>
      <div className="form-row-2">
        <div className="field-group">
          <label htmlFor="p-name">Contact Name</label>
          <input id="p-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field-group">
          <label htmlFor="p-phone">Mobile Number (+91)</label>
          <input id="p-phone" type="tel" maxLength={10} required value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
        </div>
      </div>
      {error ? <p className="error-msg-visible">{error}</p> : null}
      <button type="submit" className="btn btn-sun btn-full">Submit Partner Request →</button>
    </form>
  );
}
