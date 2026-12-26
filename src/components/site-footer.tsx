"use client";

import Link from "next/link";
import { EMERGENCY_NUMBERS, MADRASA, PHOTO_CREDITS } from "@/content/facts";
import { useSite } from "@/lib/data/site-provider";

export function SiteFooter() {
  const { settings } = useSite().data;
  return (
    <footer className="site-footer">
      <div className="wrap footer-columns">
        <section>
          <h2>{MADRASA.name}</h2>
          <p>{settings.address}</p>
          <p>{settings.phone1}<br />{settings.email}</p>
        </section>
        <section>
          <h2>জরুরি নম্বর</h2>
          <ul className="hotlines">
            {EMERGENCY_NUMBERS.map(([number, label]) => (
              <li key={number}><strong>{number}</strong> {label}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>লিংক</h2>
          <ul>
            <li><a href="https://moedu.gov.bd/">শিক্ষা মন্ত্রণালয়</a></li>
            <li><a href="https://bmeb.gov.bd/">মাদ্রাসা শিক্ষা বোর্ড</a></li>
            <li><a href="https://iau.edu.bd/">ইসলামি আরবি বিশ্ববিদ্যালয়</a></li>
            <li><Link href="/admin/">অ্যাডমিন ডেমো</Link></li>
          </ul>
        </section>
      </div>
      <div className="wrap credits">
        <p>
          ভবন ও শ্রেণিকক্ষের ছবি কম্পিউটারে আঁকা, আসল মাদ্রাসার নয়।{" "}
          {PHOTO_CREDITS.map((credit) => (
            <span key={credit.what}>
              {credit.what}: <a href={credit.url}>{credit.who}</a>, {credit.license}.{" "}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
