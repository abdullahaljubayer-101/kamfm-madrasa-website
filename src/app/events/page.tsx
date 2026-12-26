import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { PostList } from "@/components/post-list";

export const metadata: Metadata = { title: "অনুষ্ঠান" };

export default function EventsPage() {
  return (
    <>
      <PageTitle title="অনুষ্ঠান" />
      <div className="wrap narrow section">
        <PostList table="events" />
      </div>
    </>
  );
}
