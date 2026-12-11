

import CodeHero from "./CodeHero";
import LogoWall from "../components/LogoWall";
import CodeTechStack from "./CodeTechStack";
import CodeWhatWeBuild from "./CodeWhatWeBuild";
import CodeFAQ from "./CodeFAQ";
export const metadata = {
  title: "Custom Coded Websites & Web Apps | Leviconx",
  description:
    "Custom-coded websites and web apps built from scratch with PHP, Next.js, React, Tailwind CSS and more. Designed and built by Levicon.",
};

export default function CodeWebsitesPage() {
  return (
    <>

      <main>
        <CodeHero />
                     <LogoWall />
          <CodeTechStack />
  <CodeWhatWeBuild />


  <CodeFAQ />
      </main>
    </>
  );
}