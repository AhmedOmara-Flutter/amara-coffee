'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useCart } from '@/components/commerce/CartContext';
import { money } from '@/lib/products';

export default function CartPage() {
  const cart = useCart();
  const shipping = cart.subtotal === 0 || cart.subtotal >= 40 ? 0 : 6;

  return (
    <main className="am-page">
      <Nav tone="light" />
      <header className="am-page-head am-page-head-sm">
        <p className="am-eyebrow">Your bag</p>
        <h1 className="am-page-title">
          {cart.count === 0 ? (
            <>Nothing in here <em>yet.</em></>
          ) : (
            <>{cart.count} {cart.count === 1 ? 'bag' : 'bags'} <em>ready to go.</em></>
          )}
        </h1>
      </header>

      {cart.count === 0 ? (
        <div className="am-cart-empty">
          <p>Pick a coffee and we will roast it the day it ships.</p>
          <Link href="/products" className="am-cta">Browse the collection</Link>
        </div>
      ) : (
        <div className="am-cart">
          <div className="am-cart-lines">
            {cart.lines.map((l) => (
              <div className="am-cart-line" key={l.key}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.image} alt={l.name} />
                <div className="am-cart-line-body">
                  <Link href={`/products/${l.slug}`} className="am-cart-line-name">{l.name}</Link>
                  <p>{l.variant} · whole bean</p>
                  <button type="button" className="am-cart-remove" onClick={() => cart.remove(l.key)}>
                    Remove
                  </button>
                </div>
                <div className="am-qty">
                  <button type="button" onClick={() => cart.setQty(l.key, l.qty - 1)} aria-label="Decrease">−</button>
                  <span>{l.qty}</span>
                  <button type="button" onClick={() => cart.setQty(l.key, l.qty + 1)} aria-label="Increase">+</button>
                </div>
                <p className="am-cart-line-price">{money(l.price * l.qty)}</p>
              </div>
            ))}
          </div>

          <aside className="am-summary">
            <h2>Summary</h2>
            <div className="am-summary-row"><span>Subtotal</span><span>{money(cart.subtotal)}</span></div>
            <div className="am-summary-row"><span>Shipping</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>
            <div className="am-summary-row am-summary-total"><span>Total</span><span>{money(cart.subtotal + shipping)}</span></div>
            <p className="am-summary-note">Free shipping over $40. Roasted and dispatched within two business days.</p>
            <Link href="/checkout" className="am-cta am-cta-block">Checkout</Link>
            <Link href="/products" className="am-summary-back">Keep shopping</Link>
          </aside>
        </div>
      )}
      <Footer />
    </main>
  );
}
