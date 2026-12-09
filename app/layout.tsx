import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esports-cuj.vercel.app"),
  title: "CUJ Esports | Central University of Jammu",
  description:
    "Completed event history and tournament results from CUJ Esports.",
  icons: {
    icon: "/img/favicon.png",
  },
  openGraph: {
    title: "CUJ Esports | Central University of Jammu",
    description:
      "CUJ Esports event history and confirmed results from Dominion 2026 and Anantkhel 2026 at Central University of Jammu.",
    images: ["/img/dominion-2026-poster.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "CUJ Esports | Central University of Jammu",
    description:
      "Confirmed Dominion 2026 winners and Anantkhel 2026 results.",
    images: ["/img/dominion-2026-poster.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={archivo.className}>{children}</body>
    </html>
  );
}
