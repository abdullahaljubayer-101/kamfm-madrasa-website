import type { Metadata } from "next";
import { PageTitle } from "@/components/page-title";
import { PostList } from "@/components/post-list";

export const metadata: Metadata = { title: "নোটিশ" };

export default function NoticesPage() {
  return (
    <>
      <PageTitle title="নোটিশ" />
      <div className="wrap narrow section">
        <PostList table="notices" />
      </div>
    </>
  );
}
