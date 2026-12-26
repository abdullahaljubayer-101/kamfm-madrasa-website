export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  links: NavLink[];
}

export const NAVIGATION: (NavLink | NavGroup)[] = [
  { label: "পরিচিতি", href: "/about/" },
  {
    label: "প্রশাসন",
    links: [
      { label: "শিক্ষকবৃন্দ", href: "/teachers/" },
      { label: "ম্যানেজিং কমিটি", href: "/committee/" },
      { label: "কর্মকর্তা ও কর্মচারী", href: "/staff/" },
    ],
  },
  {
    label: "একাডেমিক",
    links: [
      { label: "শিক্ষার্থীর সংখ্যা", href: "/students/" },
      { label: "ক্লাস রুটিন", href: "/routine/" },
      { label: "ফলাফল", href: "/results/" },
    ],
  },
  {
    label: "সংবাদ",
    links: [
      { label: "নোটিশ", href: "/notices/" },
      { label: "অনুষ্ঠান", href: "/events/" },
      { label: "গ্যালারি", href: "/gallery/" },
    ],
  },
  { label: "যোগাযোগ", href: "/contact/" },
];
