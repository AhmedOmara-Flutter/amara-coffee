'use client';

import dynamic from 'next/dynamic';
import CanvasBoundary from './CanvasBoundary';
import { products } from '@/lib/products';

const BagViewer = dynamic(() => import('./BagViewer'), { ssr: false });

export default function BagSingle({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <CanvasBoundary
      fallback={
        <div className="am-bag-single am-bag-fallback">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.name} bag`} />
          </figure>
        </div>
      }
    >
      <BagViewer products={[p]} className="am-bag-single" />
    </CanvasBoundary>
  );
}
