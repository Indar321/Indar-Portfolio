import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "INDAR® — Digital Portfolio", description: "Indar — independent design portfolio from Chhattisgarh, India." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
