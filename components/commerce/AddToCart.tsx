'use client';

import { useState } from 'react';
import { money, type Product } from '@/lib/products';
import { useCart } from './CartContext';

export default function AddToCart({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [added, setAdded] = useState(false);
  const cart = useCart();
  const variant = product.variants.find((v) => v.id === variantId)!;

  return (
    <div className="am-buy">
      <div className="am-variants" role="group" aria-label="Bag size">
        {product.variants.map((v) => (
          <button
            key={v.id}
            type="button"
            className="am-variant"
            data-active={v.id === variantId}
            onClick={() => setVariantId(v.id)}
          >
            <span>{v.label}</span>
            <span className="am-variant-price">{money(v.price)}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className="am-cta am-buy-btn"
        onClick={() => {
          cart.add(
            { slug: product.slug, name: product.name, variant: variant.label, price: variant.price, image: product.image },
            1
          );
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
      >
        {added ? 'Added to bag' : `Add to bag — ${money(variant.price)}`}
      </button>
      <p className="am-buy-note">Roasted to order. Ships in 1–2 business days.</p>
    </div>
  );
}
