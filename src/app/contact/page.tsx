"use client";

import { PageTitle } from "@/components/page-title";
import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";

export default function ContactPage() {
  const { settings } = useSite().data;
  const social = [
    ["ফেসবুক", settings.facebook],
    ["লিংকডইন", settings.linkedin],
    ["ইউটিউব", settings.youtube],
  ].filter(([, url]) => /^https?:\/\//.test(url));

  return (
    <>
      <PageTitle title="যোগাযোগ" />
      <div className="wrap section contact">
        <dl className="fact-table">
          <div><dt>ঠিকানা</dt><dd>{settings.address}</dd></div>
          <div><dt>মোবাইল</dt><dd>{[settings.phone1, settings.phone2].filter(Boolean).join(", ")}</dd></div>
          <div><dt>ইমেইল</dt><dd>{settings.email}</dd></div>
          {social.length > 0 && (
            <div>
              <dt>সামাজিক মাধ্যম</dt>
              <dd className="social">{social.map(([label, url]) => <a key={label} href={url}>{label}</a>)}</dd>
            </div>
          )}
        </dl>
        <figure>
          <img src={asset("/images/area-satellite.jpg")} alt="কাশিমাড়ী ইউনিয়ন এলাকার উপগ্রহের ছবি" />
          <figcaption>
            কাশিমাড়ী ইউনিয়ন এলাকা, উপগ্রহ থেকে।{" "}
            <a href="https://www.openstreetmap.org/#map=14/22.3796/89.1648">মানচিত্রে দেখুন</a>
          </figcaption>
        </figure>
      </div>
    </>
  );
}
