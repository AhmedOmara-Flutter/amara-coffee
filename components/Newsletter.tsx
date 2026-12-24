'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <section className="am-news">
      <div className="am-news-inner">
        <p className="am-eyebrow am-eyebrow-light">The Sunday pour</p>
        <h2 className="am-news-title">
          Brew notes, new lots, and the occasional
          <br />
          <em>over-enthusiastic</em> recipe.
        </h2>
        <form
          className="am-news-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.includes('@')) return;
            setDone(true);
            setEmail('');
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            aria-label="Email address"
            className="am-news-input"
          />
          <button type="submit" className="am-news-btn">
            {done ? 'You are on the list' : 'Subscribe'}
          </button>
        </form>
        <p className="am-news-note">One email a week. No resends, no reprints.</p>
      </div>
    </section>
  );
}
