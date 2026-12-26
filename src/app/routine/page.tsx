import type { Metadata } from "next";
import { ClassFiles } from "@/components/class-files";
import { PageTitle } from "@/components/page-title";

export const metadata: Metadata = { title: "ক্লাস রুটিন" };

export default function RoutinePage() {
  return (
    <>
      <PageTitle title="ক্লাস রুটিন">আপনার শ্রেণির রুটিন নামিয়ে নিন।</PageTitle>
      <div className="wrap section">
        <ClassFiles kind="routine" />
      </div>
    </>
  );
}
