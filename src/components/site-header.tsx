"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MADRASA } from "@/content/facts";
import { NAVIGATION } from "@/content/navigation";
import { useSite } from "@/lib/data/site-provider";
import { bangla } from "@/lib/format";
import { Logo } from "./logo";

export function SiteHeader() {
  const { settings } = useSite().data;
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [group, setGroup] = useState("");

  useEffect(() => {
    setMenuOpen(false);
    setGroup("");
  }, [pathname]);

  useEffect(() => {
    if (!group && !menuOpen) return;
    const close = () => {
      setGroup("");
      setMenuOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [group, menuOpen]);

  const current = (href: string) => (pathname.startsWith(href) ? "page" : undefined);

  return (
    <header className="site-header" ref={header}>
      <div className="utility">
        <div className="wrap">
          <span>EIIN ১১৮৯৭৮</span>
          <span>স্থাপিত {bangla(MADRASA.founded)}</span>
          <span className="utility-contact">{settings.phone1}</span>
          <span className="utility-contact">{settings.email}</span>
          <Link href="/admin/">অ্যাডমিন</Link>
        </div>
      </div>
      <div className="wrap masthead">
        <Link href="/" className="brand">
          <Logo />
          <span>
            <strong>{MADRASA.name}</strong>
            <small>কাশিমাড়ী, শ্যামনগর, সাতক্ষীরা</small>
          </span>
        </Link>
        <button className="menu-button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "বন্ধ" : "মেনু"}
        </button>
        <nav id="site-nav" className={menuOpen ? "open" : ""} aria-label="প্রধান মেনু">
          {NAVIGATION.map((item) =>
            "href" in item ? (
              <Link key={item.label} href={item.href} aria-current={current(item.href)}>{item.label}</Link>
            ) : (
              <div key={item.label} className="nav-group">
                <button
                  aria-expanded={group === item.label}
                  data-current={item.links.some((link) => current(link.href)) || undefined}
                  onClick={() => setGroup(group === item.label ? "" : item.label)}
                >
                  {item.label}
                </button>
                {group === item.label && (
                  <div className="nav-panel">
                    {item.links.map((link) => (
                      <Link key={link.href} href={link.href} aria-current={current(link.href)}>{link.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
          <Link href="/admission/" className="nav-cta" aria-current={current("/admission/")}>ভর্তি</Link>
        </nav>
      </div>
    </header>
  );
}
