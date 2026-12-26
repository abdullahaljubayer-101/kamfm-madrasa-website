import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { PeopleGrid } from "@/components/people-grid";

export const metadata: Metadata = { title: "ম্যানেজিং কমিটি" };

export default function CommitteePage() {
  return (
    <>
      <PageTitle title="ম্যানেজিং কমিটি" />
      <div className="wrap section">
        <PeopleGrid group="committee" />
      </div>
    </>
  );
}
