'use client';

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
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <nav className={`am-nav ${tone === 'light' ? 'am-nav-light' : ''}`}>
      <Link href="/" aria-label="AMARA home">
        <BeanMark />
      </Link>
      <div className="am-nav-links">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="am-nav-link" data-active={isActive(l.href)}>
            {l.label}
          </Link>
        ))}
      </div>
      <Link href="/cart" className="am-nav-bag" aria-label="Your bag">
        Bag
        <span className="am-nav-count" data-empty={cart.count === 0}>{cart.count}</span>
      </Link>
      <Link href="/products" className="am-nav-cta">
        Order Now
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </nav>
  );
}
