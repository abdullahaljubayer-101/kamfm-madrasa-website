"use client";

import Link from "next/link";
import { useSite } from "@/lib/data/site-provider";
import { dateParts, newestFirst } from "@/lib/format";

interface Props {
  table: "notices" | "events";
  limit?: number;
}

export function PostList({ table, limit }: Props) {
  const { data } = useSite();
  const posts = newestFirst(data[table]).slice(0, limit);
  if (posts.length === 0) return <p className="empty">এখন কিছু নেই।</p>;
  return (
    <ul className="post-list">
      {posts.map((post) => {
        const { day, month, year } = dateParts(post.date);
        return (
          <li key={post.id}>
            <Link href={`/${table}/view/?id=${encodeURIComponent(post.id)}`}>
              <time dateTime={post.date}>
                <b>{day}</b>
                <span>{month} <br />{year}</span>
              </time>
              <span className="post-title">{post.title}</span>
              {post.file && <span className="tag">ফাইল আছে</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
