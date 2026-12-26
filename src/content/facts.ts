// Public information about the madrasa. Unlike the sample data, this is real.
// Sources: sohopathi.com and locator.eduportalbd.com (EIIN 118978), read in December 2026.

export const MADRASA = {
  name: "কাশিমারী আদর্শ মহিলা ফাজিল মাদ্রাসা",
  shortName: "কাশিমারী মহিলা ফাজিল মাদ্রাসা",
  founded: 1994,
};

export const FACTS: [string, string][] = [
  ["EIIN", "১১৮৯৭৮"],
  ["প্রতিষ্ঠান কোড", "১৫৭২৩"],
  ["প্রতিষ্ঠাকাল", "১৯৯৪"],
  ["ধরন", "মহিলা মাদ্রাসা, এমপিওভুক্ত"],
  ["সর্বোচ্চ স্তর", "ফাজিল"],
  ["শিফট ও মাধ্যম", "দিবা, বাংলা"],
  ["ইউনিয়ন", "কাশিমাড়ী"],
  ["উপজেলা ও জেলা", "শ্যামনগর, সাতক্ষীরা"],
];

export const SURVEY_YEAR = 2024;
export const SURVEY: { value: number; unit?: string; label: string }[] = [
  { value: 737, label: "শিক্ষার্থী" },
  { value: 22, label: "শিক্ষক" },
  { value: 23, label: "কক্ষ" },
  { value: 7, label: "কর্মচারী" },
];

/** Share of students who passed, in percent. */
export const PASS_RATES: { exam: string; years: { year: number; rate: number; gpa5?: number }[] }[] = [
  {
    exam: "দাখিল",
    years: [
      { year: 2022, rate: 100 },
      { year: 2023, rate: 95.5 },
      { year: 2024, rate: 100, gpa5: 12 },
      { year: 2025, rate: 82.1 },
      { year: 2026, rate: 28 },
    ],
  },
  {
    exam: "আলিম",
    years: [
      { year: 2023, rate: 100 },
      { year: 2024, rate: 100, gpa5: 6 },
      { year: 2025, rate: 65.4 },
      { year: 2026, rate: 40 },
    ],
  },
];

export const EMERGENCY_NUMBERS: [string, string][] = [
  ["৯৯৯", "জাতীয় জরুরি সেবা"],
  ["১০৯", "নারী ও শিশু নির্যাতন প্রতিরোধ"],
  ["১০৯৮", "শিশু সহায়তা"],
  ["৩৩৩", "সরকারি তথ্য ও সেবা"],
];

export const PHOTO_CREDITS: { what: string; who: string; license: string; url: string }[] = [
  {
    what: "উপগ্রহের ছবি",
    who: "Sentinel-2 cloudless by EOX (contains modified Copernicus Sentinel data 2016 & 2017)",
    license: "CC BY 4.0",
    url: "https://s2maps.eu",
  },
  {
    what: "শ্যামনগরের জলাভূমি",
    who: "Cayambe, Wikimedia Commons",
    license: "CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/Category:Shyamnagar_Upazila",
  },
];
