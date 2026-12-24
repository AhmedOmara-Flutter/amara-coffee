'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useCart } from '@/components/commerce/CartContext';
import { money } from '@/lib/products';

export default function CheckoutPage() {
  const cart = useCart();
  const [placed, setPlaced] = useState<string | null>(null);
  const shipping = cart.subtotal === 0 || cart.subtotal >= 40 ? 0 : 6;
  const total = cart.subtotal + shipping;

  if (placed) {
    return (
      <main className="am-page">
        <Nav tone="light" />
        <div className="am-confirm">
          <p className="am-eyebrow">Order {placed}</p>
          <h1 className="am-page-title">Thank you. <em>It is roasting.</em></h1>
          <p className="am-page-lede">
            Your coffee ships within two business days, dated on the base.
          </p>
          <Link href="/products" className="am-cta">Back to the collection</Link>
        </div>
        <Footer />
      </main>
    );
  }

  if (cart.count === 0) {
    return (
      <main className="am-page">
        <Nav tone="light" />
        <div className="am-confirm">
          <p className="am-eyebrow">Checkout</p>
          <h1 className="am-page-title">Your bag is <em>empty.</em></h1>
          <Link href="/products" className="am-cta">Browse the collection</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="am-page">
      <Nav tone="light" />
      <div className="am-checkout">
        <form
          className="am-checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            const id = 'AM-' + Math.random().toString(36).slice(2, 7).toUpperCase();
            setPlaced(id);
            cart.clear();
          }}
        >
          <h1 className="am-checkout-title">Checkout</h1>

          <fieldset>
            <legend>Contact</legend>
            <label>Email<input type="email" required placeholder="you@email.com" /></label>
            <label>Phone<input type="tel" required placeholder="+20 100 000 0000" /></label>
          </fieldset>

          <fieldset>
            <legend>Shipping</legend>
            <label>Full name<input type="text" required placeholder="Your name" /></label>
            <label>Address<input type="text" required placeholder="Street and building" /></label>
            <div className="am-field-row">
              <label>City<input type="text" required placeholder="Tanta" /></label>
              <label>Postal code<input type="text" required placeholder="31511" /></label>
            </div>
            <label>Country
              <select defaultValue="Egypt">
                <option>Egypt</option>
                <option>United Arab Emirates</option>
                <option>Saudi Arabia</option>
                <option>United Kingdom</option>
                <option>United States</option>
              </select>
            </label>
          </fieldset>

          <fieldset>
            <legend>Payment</legend>
            <label>Card number<input type="text" required inputMode="numeric" placeholder="4242 4242 4242 4242" /></label>
            <div className="am-field-row">
              <label>Expiry<input type="text" required placeholder="MM / YY" /></label>
              <label>CVC<input type="text" required inputMode="numeric" placeholder="123" /></label>
            </div>
            <p className="am-fine">Demo checkout. No card is charged and no card data is stored or sent anywhere.</p>
          </fieldset>

          <button type="submit" className="am-cta am-cta-block">Place order — {money(total)}</button>
        </form>

        <aside className="am-summary am-summary-sticky">
          <h2>Your order</h2>
          {cart.lines.map((l) => (
            <div className="am-summary-line" key={l.key}>
              <span>{l.qty} × {l.name} <em>{l.variant}</em></span>
              <span>{money(l.price * l.qty)}</span>
            </div>
          ))}
          <div className="am-summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
          <div className="am-summary-row am-summary-total"><span>Total</span><span>{money(total)}</span></div>
        </aside>
      </div>
      <Footer />
    </main>
  );
}
