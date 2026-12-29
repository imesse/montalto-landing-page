import type { Metadata, Viewport } from "next";
import { Antonio, B612 } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Antonio({
  variable: "--font-display",
  subsets: ["latin"],
});

// B612 nasce per i display di cabina Airbus: leggibile, e di casa in un campo di volo.
const text = B612({
  variable: "--font-text",
  weight: ["400", "700"],
  subsets: ["latin"],
});

// Serve solo per il nome del fiume sulla mappa: niente precaricamento.
const italic = B612({
  variable: "--font-italic",
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  preload: false,
});

const title = "Avioclub Montalto: volo e scuola VDS a Montalto Dora";
const description =
  "Campo di volo a Montalto Dora, alle porte della Valle d’Aosta: ULM e VDS, aviazione generale, volo a vela e scuola VDS. Pista 14/32 di oltre 800 metri.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: site.name,
    url: "/",
    title,
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#184a80",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className={`${display.variable} ${text.variable} ${italic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
