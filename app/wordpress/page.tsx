

import WPHero from "./WPHero";
import LogoWall from "../components/LogoWall";
import WhatWeBuild from "./WhatWeBuild";
import WhyWordPress from "./WhyWordPress";
import WPFAQ from "./WPFAQ";
export const metadata = {
  title: "WordPress Website Design | Levicon",
  description:
    "Custom WordPress websites that look premium, load fast and are easy for your team to edit. Designed and built by Levicon.",
};

export default function WordPressPage() {
  return (
    <>

      <main>
        <WPHero />
             <LogoWall />
               <WhatWeBuild />
                 <WhyWordPress />
  <WPFAQ />


      </main>

    </>
  );
}