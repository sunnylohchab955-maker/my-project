import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

import { Playfair_Display, Inter } from "next/font/google";
import Providers from "./providers";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});


export const metadata: Metadata = {
  title: "LeviconX | Website Development & Custom Dashboards",
  description:"LeviconX builds high-performance websites, e-commerce platforms and custom dashboards./ ",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
  <body suppressHydrationWarning>
  <Providers>

             <Header />  
        {children}


 <Footer />
 </Providers>
      </body>
    </html>
  );
}