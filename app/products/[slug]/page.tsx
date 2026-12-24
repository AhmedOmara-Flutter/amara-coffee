import Link from 'next/link';
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import AddToCart from '@/components/commerce/AddToCart';
import BagSingle from '@/components/three/BagSingle';
import { getProduct, products, money } from '@/lib/products';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main className="am-page">
      <Nav tone="light" />
      <div className="am-pdp">
        <div className="am-pdp-media">
          <div className="am-pdp-canvas">
            <BagSingle slug={product.slug} />
          </div>
          <div className="am-pdp-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name} />
          </div>
        </div>

        <div className="am-pdp-info">
          <Link href="/products" className="am-back">Back to all coffee</Link>
          <p className="am-eyebrow">{product.origin} · {product.roast} roast</p>
          <h1 className="am-pdp-title">{product.name}</h1>
          <p className="am-pdp-tagline">{product.tagline}</p>
          <p className="am-pdp-price">{money(product.price)} <span>/ 250 g</span></p>
          <AddToCart product={product} />

          <div className="am-pdp-notes">
            {product.notes.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>

          <p className="am-pdp-desc">{product.description}</p>

          <dl className="am-spec">
            <div><dt>Origin</dt><dd>{product.origin}</dd></div>
            <div><dt>Region</dt><dd>{product.region}</dd></div>
            <div><dt>Altitude</dt><dd>{product.altitude}</dd></div>
            <div><dt>Process</dt><dd>{product.process}</dd></div>
            <div><dt>Roast</dt><dd>{product.roast}</dd></div>
            <div><dt>Brew</dt><dd>Filter, espresso, cold brew</dd></div>
          </dl>
        </div>
      </div>
      <Footer />
    </main>
  );
}
