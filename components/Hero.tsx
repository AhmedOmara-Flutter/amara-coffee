'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Nav from './Nav';

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const photo = el.querySelector<HTMLElement>('[data-hero-photo]');
    const copy = el.querySelector<HTMLElement>('[data-hero-copy]');
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (photo) photo.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
        if (copy) {
          copy.style.transform = `translate3d(0, ${y * 0.05}px, 0)`;
          copy.style.opacity = String(Math.max(0, 1 - y / 560));
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="am-hero2" ref={root}>
      <Nav />

      <div className="am-hero2-copy" data-hero-copy>
        <div className="am-eyebrow">More than coffee</div>
        <h1 className="am-h1">
          Good
          <br />
          Coffee
          <br />
          <em>Better Mood</em>
        </h1>
        <p className="am-hero-p">A premium coffee experience crafted for your everyday moments.</p>
        <Link href="/products" className="am-cta">
          Discover More
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="am-scroll am-scroll-inline">
          <span className="am-scroll-ring">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 4v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          Scroll Down
        </div>
      </div>

      <div className="am-hero2-photo">
        <div className="am-hero2-photo-inner" data-hero-photo>
          <picture>
            <source media="(max-width: 820px)" srcSet="/photos/hero-editorial-sm.jpg" />
            <img src="/photos/hero-editorial.jpg" alt="Iced coffee in a faceted glass on warm marble in morning light" />
          </picture>
        </div>
        <div className="am-hero2-veil" />
        <p className="am-hero2-caption">
          <span>No. 04 — Cerrado</span>
          <span>Iced, over clear ice</span>
        </p>
      </div>
    </section>
  );
}
