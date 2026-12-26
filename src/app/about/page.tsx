import type { Metadata } from "next";
import { AboutText } from "@/components/about-text";
import { PageTitle } from "@/components/page-title";
import { FACTS } from "@/content/facts";

export const metadata: Metadata = { title: "মাদ্রাসা সম্পর্কে" };

export default function AboutPage() {
  return (
    <>
      <PageTitle title="মাদ্রাসা সম্পর্কে" />
      <div className="wrap section about">
        <AboutText />
        <dl className="fact-table">
          {FACTS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
