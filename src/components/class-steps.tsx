"use client";

import { useSite } from "@/lib/data/site-provider";
import { bangla } from "@/lib/format";
import { byLevel, countStudents } from "@/lib/students";

/** The levels as a staircase, the first class at the bottom. */
export function ClassSteps() {
  const { data } = useSite();
  return (
    <ol className="steps">
      {byLevel(data.classes).map(({ level, classes }) => (
        <li key={level}>
          <h3>{level}</h3>
          <p>{classes.length === 1 ? classes[0].name : `${classes[0].name} থেকে ${classes.at(-1)!.name}`}</p>
          <strong>{bangla(countStudents(classes).total)} জন</strong>
        </li>
      ))}
    </ol>
  );
}
