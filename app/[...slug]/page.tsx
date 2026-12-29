import SitePage from "../components/site-page";
import { notFound } from "next/navigation";
const valid=["about","services","services/logo","services/branding","services/web","services/shopify","services/blogger","portfolio","portfolio/digitaltrade","portfolio/virox","portfolio/aayu-water-solution","portfolio/shopify-apparel-theme","portfolio/social-content-tool","portfolio/poster-generator","portfolio/seo-audit-tool","case-studies","shop","product","free-downloads","cart","checkout","my-downloads","pricing","process","blog","faq","testimonials","contact","get-a-quote","privacy","terms","refunds"];
export function generateStaticParams(){return valid.map(x=>({slug:x.split("/")}));}
export default async function Page({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;const path=slug.join("/");if(!valid.includes(path))notFound();return <SitePage slug={slug}/>;}
