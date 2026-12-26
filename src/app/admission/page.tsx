"use client";

import { AdmissionForm } from "@/components/admission-form";
import { PageTitle } from "@/components/page-title";
import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";

export default function AdmissionPage() {
  const { settings } = useSite().data;
  const papers = settings.admissionInfo.split("\n").filter((line) => line.trim());

  return (
    <>
      <PageTitle title="ভর্তি">অনলাইনে আবেদন করুন, অথবা ফরম নামিয়ে পূরণ করে অফিসে জমা দিন।</PageTitle>
      <div className="wrap section admission">
        <AdmissionForm />
        <aside>
          {papers.length > 0 && (
            <>
              <h2>যা যা লাগবে</h2>
              <ul>{papers.map((paper) => <li key={paper}>{paper}</li>)}</ul>
            </>
          )}
          {settings.admissionForm && (
            <a className="button gold" href={asset(settings.admissionForm.url)} download={settings.admissionForm.name}>
              ভর্তি ফরম নামান
            </a>
          )}
        </aside>
      </div>
    </>
  );
}
