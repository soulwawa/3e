"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectCase } from "@/lib/api";

function number(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function ProjectCases({ title, cases }: { title: string; cases: ProjectCase[] }) {
  const stories = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = Array.from(stories.current?.querySelectorAll("section") ?? []);
    const current = () => {
      // On taller screens the last heading may never reach the reading line.
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      if (atEnd) {
        // Multiple links can share this scroll position. Keep the selected heading if visible.
        const target = sections.find((item) => "#" + item.id === window.location.hash);
        const visible = target && target.getBoundingClientRect().top >= 72;
        setActive(visible ? target.id : (sections.at(-1)?.id ?? ""));
        return;
      }
      const marker = Math.max(96, Math.min(window.innerHeight / 3, 220));
      const section = sections.findLast((item) => item.getBoundingClientRect().top <= marker);
      setActive(section?.id ?? "");
    };
    current();
    window.addEventListener("scroll", current, { passive: true });
    window.addEventListener("resize", current);
    window.addEventListener("hashchange", current);
    return () => {
      window.removeEventListener("scroll", current);
      window.removeEventListener("resize", current);
      window.removeEventListener("hashchange", current);
    };
  }, []);

  return (
    <div className="longform">
      <nav id="chapters" aria-label={title + " 목차"}>
        {cases.map((item, i) => (
          <a key={item.id} href={"#" + item.id} aria-current={active === item.id ? "location" : undefined}>
            <span aria-hidden="true">{number(i)}</span>{item.label}
          </a>
        ))}
      </nav>
      <div ref={stories}>
        {cases.map((item, i) => (
          <section id={item.id} key={item.id} className="story" aria-labelledby={item.id + "-title"}>
            <div className="chapter">
              <span>{number(i)}</span>{item.label}
              <a href="#chapters">목차 ↑</a>
            </div>
            <h2 id={item.id + "-title"}>{item.title}</h2>
            {item.paragraphs.map((text) => <p key={text}>{text}</p>)}
            {item.result && <p className="observation">{item.result}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}
