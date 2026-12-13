import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "WORLD DOMINION", description: "A multiplayer geopolitical strategy game." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
