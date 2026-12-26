"use client";

import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";

export function AboutText() {
  const { settings } = useSite().data;
  return (
    <div className="about-text">
      {settings.about.split(/\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {settings.aboutImage && <img src={asset(settings.aboutImage)} alt="ভবনের বারান্দার কল্পিত ছবি" />}
    </div>
  );
}
