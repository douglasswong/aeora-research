"use client";

import Link from "next/link";
import { useState } from "react";
import { ResearchViewCount } from "@/components/ArticleViewCounter";
import type { ResearchArticle } from "@/lib/research";

export function ResearchArchive({ articles }: { articles: readonly ResearchArticle[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = Array.from(new Set(articles.map((article) => article.category))).sort();
  const search = query.trim().toLocaleLowerCase();
  const visible = articles.filter((article) =>
    (!category || article.category === category) &&
    (!search || [article.title, article.excerpt, article.category, ...(article.tags ?? [])]
      .some((field) => field.toLocaleLowerCase().includes(search)))
  );

  return (
    <>
      <div className="research-archive__filters">
        <label>Search published notes<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics or titles" /></label>
        <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option value="">All categories</option>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
      </div>
      <p className="research-archive__results" aria-live="polite">{visible.length} {visible.length === 1 ? "note" : "notes"}</p>
      <ol>
        {visible.map((article) => (
          <li key={article.slug}>
            <Link href={`/research/${article.slug}`}>
              <span className="research-archive__number">
                <span>Note {article.noteNumber}</span>
                <span className="research-archive__meta">{article.category}<br /><time dateTime={article.publishedAt}>{article.displayDate}</time></span>
              </span>
              <span className="research-archive__detail">
                <strong>{article.title}</strong>
                <span className="research-archive__excerpt">{article.excerpt}</span>
              </span>
              <span className="research-archive__action">
                <span className="research-archive__reading-time">{article.readingTime}</span>
                <ResearchViewCount slug={article.slug} />
                <span className="research-archive__read-note">Read note</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      {visible.length === 0 ? <p className="research-archive__empty">No notes match your search. Try another term or category.</p> : null}
    </>
  );
}
