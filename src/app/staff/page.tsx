import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { PeopleGrid } from "@/components/people-grid";

export const metadata: Metadata = { title: "কর্মকর্তা ও কর্মচারী" };

export default function StaffPage() {
  return (
    <>
      <PageTitle title="কর্মকর্তা ও কর্মচারী" />
      <div className="wrap section">
        <PeopleGrid group="staff" />
      </div>
    </>
  );
}
