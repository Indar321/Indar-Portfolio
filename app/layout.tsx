import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Indrajeet Pisda — Graphic & Digital Designer",
  description: "The portfolio of Indrajeet Pisda — graphic design, visual identities and digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
