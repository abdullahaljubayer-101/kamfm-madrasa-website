"use client";

import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";
import { byLevel } from "@/lib/students";

export function ClassFiles({ kind }: { kind: "routine" | "result" }) {
  const { data } = useSite();
  return (
    <div className="class-files">
      {byLevel(data.classes).map(({ level, classes }) => (
        <section key={level}>
          <h2>{level}</h2>
          <ul>
            {classes.map((item) => {
              const file = item[kind];
              return (
                <li key={item.id}>
                  <span>{item.name}</span>
                  {file ? (
                    <a href={asset(file.url)} download={file.name} aria-label={`${item.name}: ফাইল নামান`}>নামান</a>
                  ) : (
                    <span className="muted">এখনো নেই</span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
