import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';

export const metadata = { title: 'About — AMARA' };

export default function AboutPage() {
  return (
    <main className="am-page">
      <Nav tone="light" />
      <header className="am-page-head">
        <p className="am-eyebrow">Since 2019</p>
        <h1 className="am-page-title">
          A small roastery
          <br />
          <em>in Tanta.</em>
        </h1>
        <p className="am-page-lede">
          Two roasters, one drum machine, and a standing rule: if we would not drink it on a Tuesday morning, it
          does not get a bag.
        </p>
      </header>

      <div className="am-about-hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/about-roastery.jpg" alt="The roastery" />
      </div>

      <div className="am-about-grid">
        <div>
          <h2>How it started</h2>
          <p>
            AMARA began as a market stall with a borrowed grinder and three sacks of Ethiopian coffee. The idea was
            simple and slightly stubborn: buy small lots, roast them properly, and sell them within a month of the
            roast date instead of a year.
          </p>
          <p>
            Six years later the drum is bigger and the list is longer, but the schedule has not changed. Green coffee
            in on Sunday, roasted Monday and Wednesday, packed the same afternoon.
          </p>
        </div>
        <div>
          <h2>How we roast</h2>
          <p>
            Every origin gets its own profile, logged on the same machine so we can compare batches. Light for the
            washed Ethiopians, medium for the Colombians, darker for Sumatra. Nothing is roasted to a colour; it is
            roasted to taste and dropped by development time.
          </p>
          <p>
            The bag is recyclable kraft with a one-way valve, dated by hand on the base. If the date is older than six
            weeks, do not buy it, including from us.
          </p>
        </div>
      </div>

      <div className="am-figures">
        <div><span>2019</span><p>First stall at the Tanta market</p></div>
        <div><span>6</span><p>Coffees on the list, no more</p></div>
        <div><span>12 kg</span><p>Batch size on the drum</p></div>
        <div><span>48 h</span><p>From roast to dispatch</p></div>
      </div>

      <div className="am-about-strip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/about-cupping.jpg" alt="Cupping table" loading="lazy" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/cafe-interior.jpg" alt="Cafe interior" loading="lazy" />
      </div>

      <Newsletter />
      <Footer />
    </main>
  );
}
