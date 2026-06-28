import "./globals.css";
import { Space_Grotesk, Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://mizan.ai"),
  title: "Mizan — Decision-grade enterprise AI for the Kingdom",
  description:
    "Mizan turns regulation, risk, and security operations into automated, audit-ready work for banks, regulators, and government across Saudi Arabia and the GCC.",
  keywords: [
    "Mizan", "enterprise AI", "Saudi Arabia", "GRC", "compliance AI",
    "SAMA CSF", "NCA ECC", "PDPL", "Vision 2030",
  ],
  openGraph: {
    title: "Mizan — Decision-grade enterprise AI for the Kingdom",
    description:
      "The operational AI layer for the GCC's regulated economy. Compliance, security, and government — automated and audit-ready.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#06120F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${arabic.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
