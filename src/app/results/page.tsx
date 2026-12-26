import type { Metadata } from "next";
import { ClassFiles } from "@/components/class-files";
import { PageTitle } from "@/components/page-title";
import { PassRates } from "@/components/pass-rates";

export const metadata: Metadata = { title: "ফলাফল" };

export default function ResultsPage() {
  return (
    <>
      <PageTitle title="ফলাফল">শ্রেণি অনুযায়ী পরীক্ষার ফল নামিয়ে নিন।</PageTitle>
      <div className="wrap section">
        <ClassFiles kind="result" />
      </div>
      <div className="wrap section">
        <h2>বোর্ড পরীক্ষার ফল</h2>
        <PassRates />
        <p className="muted">সূত্র: sohopathi.com, ডিসেম্বর ২০২৬</p>
      </div>
    </>
  );
}
