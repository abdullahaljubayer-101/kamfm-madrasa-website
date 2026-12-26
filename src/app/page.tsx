"use client";

import Link from "next/link";
import { ClassSteps } from "@/components/class-steps";
import { PostList } from "@/components/post-list";
import { MADRASA, SURVEY, SURVEY_YEAR } from "@/content/facts";
import { useSite } from "@/lib/data/site-provider";
import { asset, bangla, formatDate, newestFirst } from "@/lib/format";
import { peopleIn } from "@/lib/people";

export default function HomePage() {
  const { data } = useSite();
  const { settings } = data;
  const announcements = newestFirst(data.announcements).slice(0, 2);
  const head = peopleIn(data.people, "teacher")[0];
  const president = peopleIn(data.people, "committee")[0];

  return (
    <>
      <section className="hero">
        {settings.heroImage && <img src={asset(settings.heroImage)} alt="" />}
        <div className="hero-text">
          <h1>{MADRASA.name}</h1>
          <p>প্রথম শ্রেণি থেকে ফাজিল পর্যন্ত মেয়েদের লেখাপড়া, বাড়ির কাছেই।</p>
          <div className="hero-actions">
            <Link className="button gold" href="/admission/">ভর্তির তথ্য</Link>
            <Link className="plain-link" href="/about/">মাদ্রাসা সম্পর্কে</Link>
          </div>
        </div>
      </section>

      {announcements.length > 0 && (
        <section className="announcements" aria-label="জরুরি ঘোষণা">
          <div className="wrap">
            <h2>জরুরি ঘোষণা</h2>
            <ul>
              {announcements.map((item) => (
                <li key={item.id}>
                  <time dateTime={item.date}>{formatDate(item.date)}</time>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="wrap section news">
        <div>
          <header className="section-head">
            <h2>নোটিশ বোর্ড</h2>
            <Link href="/notices/">সব নোটিশ</Link>
          </header>
          <PostList table="notices" limit={5} />
        </div>
        <div className="news-side">
          <header className="section-head">
            <h2>অনুষ্ঠান</h2>
            <Link href="/events/">সব অনুষ্ঠান</Link>
          </header>
          <PostList table="events" limit={3} />
        </div>
      </section>

      <section className="survey">
        <div className="wrap">
          <dl>
            {SURVEY.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{bangla(value)}</dd>
              </div>
            ))}
          </dl>
          <p>সূত্র: {bangla(SURVEY_YEAR)} সালের শিক্ষা জরিপ</p>
        </div>
      </section>

      <section className="wrap section levels">
        <h2>এক মাদ্রাসায় চার ধাপ</h2>
        <ClassSteps />
      </section>

      <section className="wrap section intro">
        {settings.aboutImage && <img src={asset(settings.aboutImage)} alt="ভবনের বারান্দার কল্পিত ছবি" loading="lazy" />}
        <div>
          <h2>{bangla(MADRASA.founded)} সাল থেকে কাশিমাড়ীতে</h2>
          {settings.about.split(/\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <Link href="/about/">আরও পড়ুন</Link>
        </div>
      </section>

      <section className="messages">
        <div className="wrap">
          <figure>
            <blockquote>{settings.headMessage}</blockquote>
            <figcaption>{head && <><strong>{head.name}</strong>, {head.role}</>}</figcaption>
          </figure>
          <figure>
            <blockquote>{settings.presidentMessage}</blockquote>
            <figcaption>{president && <><strong>{president.name}</strong>, {president.role}</>}</figcaption>
          </figure>
        </div>
      </section>

      <section className="place">
        <img src={asset("/images/area-satellite.jpg")} alt="কাশিমাড়ী ইউনিয়ন এলাকার উপগ্রহের ছবি" loading="lazy" />
        <div className="place-text">
          <h2>নদী আর ঘেরের মাঝখানে</h2>
          <p>{settings.address}</p>
          <Link className="button" href="/contact/">যোগাযোগ</Link>
        </div>
      </section>
    </>
  );
}
