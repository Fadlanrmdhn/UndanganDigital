import type { Metadata, Viewport } from "next";
import { WEDDING_DATA } from "@/data/wedding";
import "./globals.css";

function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "http://localhost:3000";
  return new URL(raw.startsWith("http") ? raw : `https://${raw}`);
}

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: `The Wedding of ${WEDDING_DATA.coupleTitle} | Undangan Pernikahan Digital`,
  description: `Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan ${WEDDING_DATA.coupleTitle} pada ${WEDDING_DATA.weddingDateDisplay}.`,
  openGraph: {
    title: `The Wedding of ${WEDDING_DATA.coupleTitle}`,
    description: `Undangan Pernikahan Digital — ${WEDDING_DATA.weddingDateDisplay}, ${WEDDING_DATA.city}`,
    images: [{ url: WEDDING_DATA.heroImage, width: 900, height: 1200 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1D1815",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="bg-ivory text-ink antialiased selection:bg-gold/20 selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
