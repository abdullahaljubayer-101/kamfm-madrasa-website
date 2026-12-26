import type { Metadata } from "next";
import { Anek_Bangla } from "next/font/google";
import { SampleStrip } from "@/components/sample-strip";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MADRASA } from "@/content/facts";
import { SiteProvider } from "@/lib/data/site-provider";
import "./globals.css";
import "./admin.css";

const anek = Anek_Bangla({ subsets: ["bengali", "latin"], axes: ["wdth"], variable: "--font-anek" });

export const metadata: Metadata = {
  title: { default: MADRASA.name, template: `%s | ${MADRASA.shortName}` },
  description: "শ্যামনগর, সাতক্ষীরার একটি মহিলা মাদ্রাসার নমুনা ওয়েবসাইট।",
  robots: { index: false, follow: false }, // a demo should not appear in search results
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={anek.variable}>
      <body>
        <SiteProvider>
          <a className="skip" href="#content">মূল অংশে যান</a>
          <SampleStrip />
          <SiteHeader />
          <main id="content">{children}</main>
          <SiteFooter />
        </SiteProvider>
      </body>
    </html>
  );
}
