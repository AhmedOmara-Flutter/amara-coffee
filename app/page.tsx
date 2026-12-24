import Link from 'next/link';
import Hero from '@/components/Hero';
import Collection from '@/components/Collection';
import Story from '@/components/Story';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="am-marquee" aria-hidden="true">
        <div className="am-marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Roasted to order · Single origin · Dated on the base · Tanta, Egypt · Roasted to order · Single
              origin · Dated on the base · Tanta, Egypt ·
            </span>
          ))}
        </div>
      </section>

      <Collection />
      <Story />

      <section className="am-quote">
        <p className="am-quote-mark">“</p>
        <blockquote>
          The iced coffee in the hero is Cerrado over clear ice, 18 g in, 40 g out, poured at 1:4. It is the only
          recipe we have never changed.
        </blockquote>
        <p className="am-quote-by">Youssef — head roaster</p>
      </section>

      <section className="am-strip">
        <div className="am-strip-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/cafe-interior.jpg" alt="The bar at AMARA" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/hero-iced.jpg" alt="Iced coffee" loading="lazy" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photos/hero-espresso.jpg" alt="Espresso" loading="lazy" />
        </div>
        <div className="am-strip-copy">
          <p className="am-eyebrow">The bar</p>
          <h2>
            Come sit with us.
            <br />
            <em>Or take the bag home.</em>
          </h2>
          <Link href="/gallery" className="am-cta am-cta-light">
            See the room
          </Link>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </main>
  );
}
