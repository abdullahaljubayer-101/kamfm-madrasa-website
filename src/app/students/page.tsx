"use client";

import { PageTitle } from "@/components/page-title";
import { useSite } from "@/lib/data/site-provider";
import { bangla } from "@/lib/format";
import { byLevel, countStudents } from "@/lib/students";

export default function StudentsPage() {
  const { data } = useSite();
  const all = countStudents(data.classes);
  const hasBoys = all.boys > 0;

  return (
    <>
      <PageTitle title="শিক্ষার্থীর সংখ্যা">মোট {bangla(all.total)} জন</PageTitle>
      <div className="wrap narrow section">
        <table className="student-table">
          <thead>
            <tr>
              <th scope="col">শ্রেণি</th>
              {hasBoys && <th scope="col">ছাত্র</th>}
              <th scope="col">ছাত্রী</th>
              {hasBoys && <th scope="col">মোট</th>}
            </tr>
          </thead>
          {byLevel(data.classes).map(({ level, classes }) => {
            const sum = countStudents(classes);
            return (
              <tbody key={level}>
                <tr className="level-row">
                  <th scope="rowgroup">{level}</th>
                  {hasBoys && <td>{bangla(sum.boys)}</td>}
                  <td>{bangla(sum.girls)}</td>
                  {hasBoys && <td>{bangla(sum.total)}</td>}
                </tr>
                {classes.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">{item.name}</th>
                    {hasBoys && <td>{bangla(item.boys)}</td>}
                    <td>{bangla(item.girls)}</td>
                    {hasBoys && <td>{bangla(item.boys + item.girls)}</td>}
                  </tr>
                ))}
              </tbody>
            );
          })}
        </table>
      </div>
    </>
  );
}
