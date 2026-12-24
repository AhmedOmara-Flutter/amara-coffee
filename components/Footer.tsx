import Link from 'next/link';
import { BeanMark } from './Nav';

export default function Footer() {
  return (
    <footer className="am-footer">
      <div className="am-footer-top">
        <div>
          <BeanMark className="am-footer-mark" />
          <p className="am-footer-line">
            AMARA Coffee Roasters
            <br />
            Tanta, Egypt
          </p>
        </div>
        <div className="am-footer-cols">
          <div>
            <p className="am-footer-h">Shop</p>
            <Link href="/products">All coffee</Link>
            <Link href="/products/house-blend">House blend</Link>
            <Link href="/products/ethiopia-yirgacheffe">Single origins</Link>
          </div>
          <div>
            <p className="am-footer-h">Studio</p>
            <Link href="/about">About</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <p className="am-footer-h">Care</p>
            <Link href="/cart">Your bag</Link>
            <Link href="/checkout">Checkout</Link>
            <Link href="/contact">Wholesale</Link>
          </div>
        </div>
      </div>
      <div className="am-footer-base">
        <span>© {new Date().getFullYear()} AMARA. All rights reserved.</span>
        <span>Roasted in small batches.</span>
      </div>
    </footer>
  );
}
