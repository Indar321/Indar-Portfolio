import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Indrajeet Pisda — Portfolio", description: "Independent designer and digital experience developer based in Raipur, India." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
