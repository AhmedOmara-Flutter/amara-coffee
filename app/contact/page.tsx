'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="am-page">
      <Nav tone="light" />
      <div className="am-contact">
        <div className="am-contact-copy">
          <p className="am-eyebrow">Say hello</p>
          <h1 className="am-page-title">
            Wholesale, press,
            <br />
            <em>or a brew question.</em>
          </h1>
          <p className="am-page-lede">
            We answer within a day. If it is about an order, put the order number in the message and we will find it
            faster.
          </p>

          <dl className="am-contact-list">
            <div><dt>Email</dt><dd>hello@amara.coffee</dd></div>
            <div><dt>Roastery</dt><dd>El Geish Street, Tanta, Egypt</dd></div>
            <div><dt>Hours</dt><dd>Sun–Thu, 9:00–18:00 EET</dd></div>
            <div><dt>Wholesale</dt><dd>wholesale@amara.coffee</dd></div>
          </dl>
        </div>

        <form
          className="am-contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {sent ? (
            <div className="am-contact-thanks">
              <h2>Message sent.</h2>
              <p>We will reply from hello@amara.coffee within one business day.</p>
              <button type="button" className="am-summary-back" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          ) : (
            <>
              <label>Name<input type="text" required placeholder="Your name" /></label>
              <label>Email<input type="email" required placeholder="you@email.com" /></label>
              <label>Subject
                <select defaultValue="Order question">
                  <option>Order question</option>
                  <option>Wholesale</option>
                  <option>Press</option>
                  <option>Brew help</option>
                  <option>Something else</option>
                </select>
              </label>
              <label>Message<textarea required rows={5} placeholder="How can we help?" /></label>
              <button type="submit" className="am-cta am-cta-block">Send message</button>
            </>
          )}
        </form>
      </div>
      <Footer />
    </main>
  );
}
