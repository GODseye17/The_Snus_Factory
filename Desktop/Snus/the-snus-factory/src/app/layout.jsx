import { QuoteProvider } from '@/lib/QuoteContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AgeGate from '@/components/layout/AgeGate';
import QuoteDrawer from '@/components/quote/QuoteDrawer';
import CustomCursor from '@/components/ui/CustomCursor';
import GrainOverlay from '@/components/ui/GrainOverlay';
import './globals.css';

export const metadata = {
  title: 'THE SNUS FACTORY | Premium White Label Manufacturing',
  description: 'Turnkey nicotine pouch manufacturing. Custom formulations, rapid production, and worldwide shipping.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QuoteProvider>
          <GrainOverlay />
          <CustomCursor />
          <AgeGate />
          <Navbar />
          <QuoteDrawer />
          <main>{children}</main>
          <Footer />
        </QuoteProvider>
      </body>
    </html>
  );
}