'use client';

import { useRef, useState, type FormEvent } from 'react';
import { SparkleIcon } from '@/components/ui/Icons';
import { useApp } from '@/context/AppContext';
import { CARBUDDY_ENTRIES, matchCarBuddySymptom } from '@/data/carbuddy';
import type { CarBuddyEntry } from '@/types';

export function CarBuddySection() {
  const { openBooking } = useApp();
  const [selectedId, setSelectedId] = useState<string>(CARBUDDY_ENTRIES[0]!.id);
  const [activeEntry, setActiveEntry] = useState<CarBuddyEntry>(CARBUDDY_ENTRIES[0]!);
  const [customQuery, setCustomQuery] = useState<string | null>(null);
  const [draft, setDraft] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChipClick = (entry: CarBuddyEntry) => {
    setSelectedId(entry.id);
    setActiveEntry(entry);
    setCustomQuery(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    const matched = matchCarBuddySymptom(trimmed);
    setSelectedId(matched.id);
    setActiveEntry(matched);
    setCustomQuery(trimmed);
    setDraft('');
  };

  const urgencyClass =
    activeEntry.urgency === 'High'
      ? 'urgency-tag urgency-high'
      : activeEntry.urgency === 'Medium'
        ? 'urgency-tag urgency-med'
        : 'urgency-tag urgency-low';

  return (
    <section className="section section-lavender" id="carbuddy">
      <div className="container carbuddy-grid">
        <div className="carbuddy-copy">
          <p className="eyebrow">AI POWERED · 24/7 ASSISTANT</p>
          <h2 className="section-title">
            India’s first AI that thinks like a technician, <span>24/7.</span>
          </h2>
          <p className="section-desc">
            Know what’s wrong before you call anyone. Tap a symptom below to see how CarBuddy
            diagnoses the issue, estimates Delhi NCR repair cost, and tells you if it’s safe to
            drive.
          </p>

          <div className="symptom-chips" role="group" aria-label="Common car symptoms">
            {CARBUDDY_ENTRIES.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className={selectedId === entry.id ? 'symptom-chip is-selected' : 'symptom-chip'}
                aria-pressed={selectedId === entry.id}
                onClick={() => handleChipClick(entry)}
              >
                {entry.chipLabel}
              </button>
            ))}
          </div>

          <div className="carbuddy-cta-row">
            <button
              type="button"
              className="btn btn-ai"
              onClick={() => inputRef.current?.focus()}
            >
              <SparkleIcon className="icon-sm" />
              Try CarBuddy — Free
            </button>
            <span className="micro-note">Instant diagnosis demo · No sign-up</span>
          </div>
        </div>

        <div className="phone-mockup">
          <div className="phone-header">
            <span className="phone-avatar" aria-hidden="true">AI</span>
            <div>
              <strong>CarBuddy AI</strong>
              <span>DriveMechanic Diagnostics · Online</span>
            </div>
            <span className="phone-pill">24×7</span>
          </div>

          <div className="phone-chat" aria-live="polite">
            <div className="chat-bubble chat-user">
              {customQuery ?? activeEntry.userPrompt}
            </div>
            <div className="chat-bubble chat-ai">
              <div className="chat-ai-title">
                <span>{activeEntry.title}</span>
                <span className={urgencyClass}>{activeEntry.urgency} Priority</span>
              </div>
              <p className="chat-ai-copy">{activeEntry.summary}</p>
              <p className="chat-ai-sub">{activeEntry.likelyNeed}</p>
              <div className="chat-estimate">
                Estimated Delhi NCR cost: {activeEntry.estimateINR}
              </div>
              <button
                type="button"
                className="chat-book-btn"
                onClick={() => openBooking({ service: activeEntry.recommendedService })}
              >
                Book Mechanic for This →
              </button>
            </div>
          </div>

          <form className="phone-input-bar" onSubmit={handleSubmit}>
            <label htmlFor="carbuddy-input" className="visually-hidden">
              Describe your car problem
            </label>
            <input
              ref={inputRef}
              id="carbuddy-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type issue (e.g. battery dead)…"
              autoComplete="off"
            />
            <button type="submit" className="phone-send-btn" aria-label="Analyze symptom">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
