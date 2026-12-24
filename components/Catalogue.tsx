'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { products, money } from '@/lib/products';

const roasts = ['All', 'Light', 'Medium', 'Medium-Dark', 'Dark'] as const;

export default function Catalogue() {
  const [roast, setRoast] = useState<string>('All');
  const [sort, setSort] = useState<'featured' | 'low' | 'high'>('featured');

  const list = useMemo(() => {
    const filtered = roast === 'All' ? products : products.filter((p) => p.roast === roast);
    const sorted = [...filtered];
    if (sort === 'low') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'high') sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [roast, sort]);

  return (
    <div className="am-catalogue">
      <div className="am-filters">
        <div className="am-filter-group">
          <span className="am-filter-label">Roast</span>
          {roasts.map((r) => (
            <button key={r} type="button" className="am-chip" data-active={roast === r} onClick={() => setRoast(r)}>
              {r}
            </button>
          ))}
        </div>
        <div className="am-filter-group">
          <span className="am-filter-label">Sort</span>
          <button type="button" className="am-chip" data-active={sort === 'featured'} onClick={() => setSort('featured')}>
            Featured
          </button>
          <button type="button" className="am-chip" data-active={sort === 'low'} onClick={() => setSort('low')}>
            Price low
          </button>
          <button type="button" className="am-chip" data-active={sort === 'high'} onClick={() => setSort('high')}>
            Price high
          </button>
        </div>
      </div>

      <div className="am-product-grid am-product-grid-wide">
        {list.map((p) => (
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

      {list.length === 0 && <p className="am-empty">Nothing in that roast right now.</p>}
    </div>
  );
}
