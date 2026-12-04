import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Open Papertrade · Applied-AI Trading Lab",
  description:
    "Paper trading on live market data, strategy backtesting, LLM behavioral coaching, and an agentic RAG analyst over SEC filings. Cited, verifiable, refusal-first. Open-source and AGPL-3.0.",
  keywords: [
    "paper trading",
    "agentic RAG",
    "SEC filings analysis",
    "retrieval-augmented generation",
    "LLM",
    "hybrid search",
    "backtesting",
    "open source finance",
  ],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Open Papertrade · Applied-AI Trading Lab",
    description:
      "Agentic RAG over SEC filings with per-claim citations and honest refusal. Plus paper trading, backtesting, and LLM behavioral coaching. Open-source.",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Papertrade · Applied-AI Trading Lab",
    description:
      "Agentic RAG over SEC filings with per-claim citations and honest refusal. Open-source.",
    images: ["/logo.png"],
  },
};

// Marks the document as scripted before first paint, so layouts that need
// JavaScript (the pinned showcase, the video controls) never flash.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Instrument+Serif&family=Inter:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
