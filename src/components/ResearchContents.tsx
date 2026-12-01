"use client";

import { useEffect, useState } from "react";

type SectionLink = { id: string; title: string };

export function ResearchContents() {
  const [sections, setSections] = useState<SectionLink[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
    const headings = document.querySelectorAll<HTMLElement>(
      ".research-article__body > section > h2"
    );
    const links = Array.from(headings).flatMap((heading, index) => {
      const title = heading.textContent?.trim();
      if (!title) return [];
      if (!heading.id) {
        let id = `article-section-${index + 1}`;
        while (document.getElementById(id)) id += "-section";
        heading.id = id;
      }
      return [{ id: heading.id, title }];
    });
    setSections(links);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  if (sections.length < 2) return null;

  return (
    <nav className="research-contents" aria-label="Article contents">
      <details>
        <summary>In this article <span aria-hidden="true">+</span></summary>
        <ol>
          {sections.map((section) => (
            <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
          ))}
          <li><a href="#research-sources-title">Sources and further reading</a></li>
        </ol>
      </details>
    </nav>
  );
}
