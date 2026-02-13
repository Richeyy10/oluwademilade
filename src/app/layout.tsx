import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Love Journey - A Valentine's Surprise",
  description: "An interactive Valentine's Day experience with animations, games, and heartfelt messages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
