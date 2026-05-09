import type { Metadata } from "next";
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: "Adiya Printex - Custom Print Kain & Hijab Makassar",
  description: "Cetak kain motif premium dari 5 pcs. Digital Sublime & Manual Screen Printing. Harga terjangkau, hasil berkualitas. Makassar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ height: '100%' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body style={{ margin: 0, padding: 0, minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
