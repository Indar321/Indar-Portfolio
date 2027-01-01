import './globals.css';
import {SiteHeader,SiteFooter} from './components/SiteChrome';
export const metadata={title:'Indar Pisda — Designer & Developer',description:'Indar Pisda is an independent graphic and digital designer and developer working across brand identity, web design, e-commerce and UI/UX.'};
export default function RootLayout({children}){return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/></head><body><SiteHeader/>{children}<SiteFooter/></body></html>}