import type { Metadata } from "next";
import { Outfit, Cinzel, Playfair_Display } from "next/font/google";
// @ts-ignore
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { ThemeProvider } from "@/components/ui/theme-provider";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-cinzel",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: "italic",
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Rekhil Alias Paulose | Full-Stack Developer",
  description:
    "Full-Stack Developer Rekhil Alias Paulose builds fast, scalable web apps with React, Next.js & Node.js. Open for freelance & consulting.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.className} ${cinzel.variable} ${playfair.variable}`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
