'use client';

import Link from 'next/link';
import dynamic from 'next/dynamic';
import CanvasBoundary from './three/CanvasBoundary';
import { products, money } from '@/lib/products';

const BagViewer = dynamic(() => import('./three/BagViewer'), { ssr: false });

export default function Collection() {
  return (
    <section className="am-collection" id="collection">
      <div className="am-collection-head">
        <div>
          <p className="am-eyebrow">The collection</p>
          <h2 className="am-collection-title">
            Six bags.
            <br />
            <em>Nothing filler.</em>
          </h2>
        </div>
        <p className="am-collection-note">
          Drag the bags to turn them. Every coffee comes in 250 g, 500 g and 1 kg, whole bean or ground to order.
        </p>
      </div>

      <div className="am-bags">
        <CanvasBoundary fallback={<div className="am-bags-canvas am-bag-fallback">{products.slice(0, 3).map((p) => (
          <figure key={p.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.name} bag`} />
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}</div>}>
          <BagViewer products={products.slice(0, 3)} className="am-bags-canvas" />
        </CanvasBoundary>
      </div>

      <div className="am-product-grid">
        {products.map((p) => (
          <Link href={`/products/${p.slug}`} className="am-card" key={p.slug}>
            <div className="am-card-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} loading="lazy" />
              <span className="am-card-roast">{p.roast}</span>
            </div>
            <div className="am-card-body">
              <div className="am-card-row">
                <h3>{p.name}</h3>
                <span>{money(p.price)}</span>
              </div>
              <p className="am-card-origin">{p.origin} · {p.region}</p>
              <p className="am-card-notes">{p.notes.join(' / ')}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
