import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const display = Unbounded({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
});

const sans = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Niona — юридические услуги в Астрахани",
  description:
    "Банкротство, арбитраж, споры с банками, жильё, семья, исполнительное производство. Конфиденциально, по договору, дистанционно по России.",
  metadataBase: new URL("https://pravo-niona.ru"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${display.variable} ${sans.variable} h-full antialiased`}>
      <body className="min-h-full overflow-x-hidden bg-[var(--bg)] text-[var(--fg)]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
