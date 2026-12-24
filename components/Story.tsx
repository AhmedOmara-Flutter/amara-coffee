'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
  {
    n: '01',
    title: 'Picked at the peak',
    body: 'Cherries are hand-sorted at the mill before anything else happens. Under-ripe and over-ripe float off; only the dense, red fruit goes on the beds.',
    image: '/photos/about-green.jpg',
  },
  {
    n: '02',
    title: 'Roasted in small batches',
    body: 'Twelve kilos at a time on a drum roaster, profiled per origin. We log first crack on every batch and drop by development time, not by colour card.',
    image: '/photos/about-roastery.jpg',
  },
  {
    n: '03',
    title: 'Dated, packed, shipped',
    body: 'Every bag is stamped with the roast date and sealed the same day. Nothing sits in a warehouse waiting for a shelf.',
    image: '/photos/beans-macro.jpg',
  },
];

export default function Story() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((node) => {
        gsap.from(node, {
          y: 46,
          opacity: 0,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: { trigger: node, start: 'top 88%' },
        });
      });

      const media = el.querySelectorAll<HTMLElement>('[data-step-media]');
      media.forEach((m, i) => {
        gsap.fromTo(
          m,
          { opacity: i === 0 ? 1 : 0, scale: 1.06 },
          {
            opacity: 1,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: `[data-step="${i}"]`,
              start: 'top 72%',
              end: 'top 32%',
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="am-story" ref={root} id="story">
      <div className="am-story-head">
        <p className="am-eyebrow">From cherry to cup</p>
        <h2 className="am-story-title" data-reveal>
          Three things happen before
          <br />
          it ever reaches your kitchen.
        </h2>
      </div>

      <div className="am-story-grid">
        <div className="am-story-media">
          {steps.map((s, i) => (
            <div className="am-story-frame" data-step-media key={s.n} style={{ opacity: i === 0 ? 1 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt={s.title} data-parallax loading="lazy" />
            </div>
          ))}
        </div>
        <div className="am-story-steps">
          {steps.map((s, i) => (
            <article className="am-story-step" data-step={i} key={s.n}>
              <span className="am-story-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
