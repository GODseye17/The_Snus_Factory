import './globals.css';

export const metadata = {
  title: 'THE SNUS FACTORY | Premium White Label Manufacturing',
  description: 'Turnkey nicotine pouch manufacturing. Custom formulations, rapid production, and worldwide shipping.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="grain-overlay"></div>
        {children}
      </body>
    </html>
  );
}