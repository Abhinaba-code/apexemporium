import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { StoreProvider } from '@/hooks/use-store';
import SiteHeader from '@/components/site-header';
import Footer from '@/components/footer';
import CartSheet from '@/components/cart-sheet';
import ProductDetailDialog from '@/components/product-detail-dialog';

export const metadata: Metadata = {
  title: 'Apex Emporium',
  description: 'A modern e-commerce product showcase by Abhinaba Roy Pradhan',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <StoreProvider>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
          <CartSheet />
          <ProductDetailDialog />
        </StoreProvider>
      </body>
    </html>
  );
}
