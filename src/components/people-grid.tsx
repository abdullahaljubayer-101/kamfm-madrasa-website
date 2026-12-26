"use client";

import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";
import { peopleIn } from "@/lib/people";
import type { PersonGroup } from "@/lib/types";

export function PeopleGrid({ group }: { group: PersonGroup }) {
  const people = peopleIn(useSite().data.people, group);
  if (people.length === 0) return <p className="empty">এখনো কারও তথ্য যোগ করা হয়নি।</p>;
  return (
    <ul className="people">
      {people.map((person) => (
        <li key={person.id}>
          {person.photo ? (
            <img src={asset(person.photo)} alt="" />
          ) : (
            <svg className="no-photo" viewBox="0 0 80 96" aria-hidden="true">
              <circle cx="40" cy="38" r="15" />
              <path d="M10 96c0-22 13-34 30-34s30 12 30 34z" />
            </svg>
          )}
          <div>
            <h2>{person.name}</h2>
            <p>{person.role}</p>
            {person.phone && <p className="person-contact">{person.phone}</p>}
            {person.email && <p className="person-contact">{person.email}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
