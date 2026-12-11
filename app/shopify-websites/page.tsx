import type { Metadata } from "next";
import Hero from "./sections/Hero";
import LogoWall from "../components/LogoWall";
import UnderTheHood from "./sections/UnderTheHood";
import MarketsServed from "./sections/MarketsServed";
import Included from "./sections/Included";
import FAQ from "./sections/FAQ";
export const metadata: Metadata = {
  title: "Shopify Website Design & Development | Levicon",
  description:
    "Levicon designs and builds high-converting Shopify stores that look premium, load fast and help your brand sell more.",
};

export default function ShopifyWebsites() {
  return (
    <main>
      <Hero />
     <LogoWall />
  <UnderTheHood />
       <MarketsServed />    
             <Included />
<FAQ />
      {/* next sections go here */}
    </main>
  );
}