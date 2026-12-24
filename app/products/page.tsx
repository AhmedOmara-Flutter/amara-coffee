import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Catalogue from '@/components/Catalogue';
import Newsletter from '@/components/Newsletter';

export const metadata = { title: 'Our Coffee — AMARA' };

export default function ProductsPage() {
  return (
    <main className="am-page">
      <Nav tone="light" />
      <header className="am-page-head">
        <p className="am-eyebrow">The collection</p>
        <h1 className="am-page-title">
          Coffee we would
          <br />
          <em>drink ourselves.</em>
        </h1>
        <p className="am-page-lede">
          Six coffees, roasted in Tanta and dated on the base. Whole bean by default, ground to order if you ask.
        </p>
      </header>
      <Catalogue />
      <Newsletter />
      <Footer />
    </main>
  );
}
