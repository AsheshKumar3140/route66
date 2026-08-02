import type { Metadata } from "next";
import { Bebas_Neue, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const plex = IBM_Plex_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
});

const description =
  "Highway heat. Stall flavor. Smash burgers, fries, and shakes at Malir Cant, Freddy’s — The Food Street.";

export const metadata: Metadata = {
  title: "ROUTE66 — Smash burgers at Freddy’s Food Street",
  description,
  openGraph: {
    title: "ROUTE66 — Take the route. Taste the reward.",
    description,
    type: "website",
    images: [{ url: "/images/burger-double.png", width: 1024, height: 1024 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
