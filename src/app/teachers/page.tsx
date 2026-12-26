import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { PeopleGrid } from "@/components/people-grid";

export const metadata: Metadata = { title: "শিক্ষকবৃন্দ" };

export default function TeachersPage() {
  return (
    <>
      <PageTitle title="শিক্ষকবৃন্দ" />
      <div className="wrap section">
        <PeopleGrid group="teacher" />
      </div>
    </>
  );
}
