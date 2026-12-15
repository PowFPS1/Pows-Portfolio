import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/fugaz-one/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://powsportfolio.dev"),
  title: "PowFPS1 | Roblox Scripter",
  description: "I’m Pow. I write Luau for Roblox games. Watch my parkour, combat, and basketball clips, or find me on Discord for paid commissions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
