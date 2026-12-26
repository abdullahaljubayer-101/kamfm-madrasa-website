import { PASS_RATES } from "@/content/facts";
import { bangla } from "@/lib/format";

export function PassRates() {
  return (
    <div className="pass-rates">
      {PASS_RATES.map(({ exam, years }) => (
        <figure key={exam}>
          <figcaption>{exam} পরীক্ষায় পাসের হার</figcaption>
          <ul>
            {years.map(({ year, rate, gpa5 }) => (
              <li key={year}>
                <span>{bangla(rate)}%</span>
                <i style={{ height: `${rate * 1.4}px` }} />
                <b>{bangla(year)}</b>
                <small>{gpa5 ? `জিপিএ-৫: ${bangla(gpa5)}` : ""}</small>
              </li>
            ))}
          </ul>
        </figure>
      ))}
    </div>
  );
}
