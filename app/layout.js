import { Syne, Inter } from "next/font/google";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

const title = "Aaina Akbar · AI/ML Engineer";
const description =
  "Aaina Akbar, AI/ML Engineer building generative AI, agentic AI, hybrid RAG, voice agents and fine-tuned LLMs. Open to full-time roles, freelance and agency work.";

export const metadata = {
  metadataBase: new URL("https://aaina-portfolio-eta.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/aaina.jpg"] },
  twitter: { card: "summary", title, description, images: ["/aaina.jpg"] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ecebe6" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0d11" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
