import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';

export const metadata = { title: 'Gallery — AMARA' };

const shots = [
  { src: '/photos/cafe-interior.jpg', alt: 'The bar at AMARA' },
  { src: '/photos/hero-iced.jpg', alt: 'Iced coffee over clear ice' },
  { src: '/photos/beans-macro.jpg', alt: 'Roasted beans' },
  { src: '/photos/about-cupping.jpg', alt: 'Cupping the morning lots' },
  { src: '/photos/hero-espresso.jpg', alt: 'Espresso' },
  { src: '/photos/about-green.jpg', alt: 'Green coffee' },
  { src: '/photos/hero-brew.jpg', alt: 'Pour over' },
  { src: '/photos/collection-bags.jpg', alt: 'The bags' },
];

export default function GalleryPage() {
  return (
    <main className="am-page">
      <Nav tone="light" />
      <header className="am-page-head">
        <p className="am-eyebrow">Gallery</p>
        <h1 className="am-page-title">
          The room,
          <br />
          <em>and what leaves it.</em>
        </h1>
      </header>

      <div className="am-gallery">
        {shots.map((s, i) => (
          <figure key={s.src} className={i % 5 === 0 ? 'am-gallery-wide' : ''}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading="lazy" />
            <figcaption>{s.alt}</figcaption>
          </figure>
        ))}
      </div>

      <Newsletter />
      <Footer />
    </main>
  );
}
