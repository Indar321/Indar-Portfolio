import Link from "next/link";
export default function SiteShell({children}:{children:React.ReactNode}) {
 return <>
  <main className="inner-page">{children}</main>
  <footer className="site-footer">
   <span>© 2026 INDRAJEET PISDA</span>
   <span>DESIGN WITH PURPOSE · BUILD WITH INTENTION</span>
   <Link href="/contact">START A PROJECT ↗</Link>
  </footer>
 </>;
}
