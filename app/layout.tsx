import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { CartProvider } from '@/components/commerce/CartContext';

const serif = localFont({
  src: [{ path: './fonts/cormorant.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-serif',
  display: 'swap',
});
const sans = localFont({
  src: [{ path: './fonts/inter.woff2', weight: '300 700', style: 'normal' }],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AMARA — Coffee Roasters',
  description:
    'A premium coffee experience crafted for your everyday moments. Single origins roasted to order, poured over clear ice.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
