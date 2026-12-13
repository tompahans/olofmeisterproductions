import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Olofmeister Productions | Esports Live Production",
  description:
    "Live esports tournaments and broadcasts, from show production and game feeds to talent, graphics, and streaming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
