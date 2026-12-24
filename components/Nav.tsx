'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './commerce/CartContext';

const links = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Our Coffee' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export function BeanMark({ className = 'am-nav-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="14" ry="19" transform="rotate(35 24 24)" fill="currentColor" />
      <path d="M13 34c9-2 13-7 22-20" stroke="#dfc4a4" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Nav({ tone = 'sand' }: { tone?: 'sand' | 'light' }) {
  const pathname = usePathname() || '/';
  const cart = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <nav className={`am-nav ${tone === 'light' ? 'am-nav-light' : ''}`} data-menu={open}>
        <Link href="/" aria-label="AMARA home" className="am-nav-logo">
          <BeanMark />
        </Link>

        <div className="am-nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="am-nav-link" data-active={isActive(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        <Link href="/cart" className="am-nav-bag" aria-label={`Bag, ${cart.count} items`}>
          Bag
          {cart.count > 0 && <span className="am-nav-count">{cart.count}</span>}
        </Link>

        <Link href="/products" className="am-nav-cta">
          Order Now
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        <button
          type="button"
          className="am-nav-toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span data-open={open} />
          <span data-open={open} />
        </button>
      </nav>

      <div className="am-nav-sheet" data-open={open} aria-hidden={!open}>
        <div className="am-nav-sheet-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/cart" onClick={() => setOpen(false)}>
            Bag{cart.count > 0 ? ` (${cart.count})` : ''}
          </Link>
        </div>
        <Link href="/products" className="am-cta am-nav-sheet-cta" onClick={() => setOpen(false)}>
          Order Now
        </Link>
        <p className="am-nav-sheet-foot">AMARA Coffee Roasters — Tanta, Egypt</p>
      </div>
    </>
  );
}
