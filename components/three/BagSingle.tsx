'use client';

import dynamic from 'next/dynamic';
import { products } from '@/lib/products';

const BagViewer = dynamic(() => import('./BagViewer'), { ssr: false });

export default function BagSingle({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  return <BagViewer products={[p]} className="am-bag-single" />;
}
