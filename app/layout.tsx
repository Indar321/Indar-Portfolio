import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIGITALTRADE® — Independent Design Studio",
  description: "DigitalTrade is an independent design studio in Chhattisgarh, India. Brand identity, websites, Shopify builds and digital experiences.",
  metadataBase: new URL("https://digital-trade.in"),
  openGraph: { title: "DIGITALTRADE® — Independent Design Studio", description: "Ideas into identities. Identities into experiences.", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
