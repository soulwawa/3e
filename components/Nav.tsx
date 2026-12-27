"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { Icon } from "./Icon";
import { profile } from "@/data/profile";

const items = [
  { label: "경력", href: "/#work" },
  { label: "실무 프로젝트", href: "/#projects" },
  { label: "개인 프로젝트", href: "/#personal" },
  { label: "연락처", href: "/#contact" },
];

export default function Nav() {
  const home = usePathname() === "/";
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }

  return (
    <header
      className="masthead"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <nav className="wrap navigation" aria-label="주 메뉴">
        <Link href="/#top" className="wordmark" onClick={() => setOpen(false)} aria-label="고석만 홈">
          <svg width="24" height="23" viewBox="0 0 24 23" aria-hidden="true">
            <path fill="currentColor" d="M0 1h24l-5 5H0zM0 9h19l-5 5H0zM0 17h14l-5 5H0z" />
          </svg>
          {profile.handle}
          <span className="byline">{profile.name} · 백엔드 개발자</span>
        </Link>
        <button onClick={toggleTheme} className="theme" aria-label="테마 전환">
          <Icon name="sun" className="hidden h-5 w-5 dark:block" />
          <Icon name="moon" className="h-5 w-5 dark:hidden" />
        </button>
        <button
          ref={toggle}
          onClick={() => setOpen((current) => !current)}
          aria-controls="main-links"
          aria-label="메뉴"
          aria-expanded={open}
          className="toggle"
        >
          <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
        </button>
        <div id="main-links" data-open={open}>
          {items.map(({ href, label }) => home ? (
            <a key={href} href={href.slice(1)} onClick={() => setOpen(false)}>{label}</a>
          ) : (
            <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
