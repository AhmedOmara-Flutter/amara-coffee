'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Nav from './Nav';

const HeroCanvas = dynamic(() => import('./three/HeroCanvas'), { ssr: false });

export default function Hero() {
  return (
    <section className="am-hero">
      <Nav />
      <div className="am-hero-canvas">
        <HeroCanvas />
      </div>
      <div className="am-hero-copy">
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
      </div>
      <div className="am-scroll">
        <span className="am-scroll-ring">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        Scroll Down
      </div>
    </section>
  );
}
