"use client";

import { useMemo, useState } from "react";
import research from "../data/research.json";

const TOPICS = [
  "All",
  "Health",
  "Agriculture",
  "Education",
  "Climate",
  "Economy",
  "Technology",
];

function SearchIcon() {
  return (
    <svg
      className="h-5 w-5 text-brand-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z"
      />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0 text-gray-400 transition-colors group-hover:text-brand-600"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function ResearchCard({ item }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug text-gray-900 group-hover:text-brand-800 sm:text-lg">
          {item.title}
        </h3>
        <ExternalIcon />
      </div>

      <p className="mt-2 text-sm text-gray-600">{item.authors.join(", ")}</p>

      <p className="mt-1 text-sm text-gray-500">
        {item.institution} · {item.country} · {item.year}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
          <svg
            className="h-3 w-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.25v11.5m0-11.5C10.8 5.1 9 4.5 6.75 4.5c-.83 0-1.66.08-2.25.25v13c.59-.17 1.42-.25 2.25-.25C9 17.5 10.8 18.1 12 19.25m0-13c1.2-1.15 3-1.75 5.25-1.75.83 0 1.66.08 2.25.25v13c-.59-.17-1.42-.25-2.25-.25-2.25 0-4.05.6-5.25 1.75"
            />
          </svg>
          Free Full Text
        </span>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">
          {item.type}
        </span>
        <span className="rounded-full bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200">
          {item.topic}
        </span>
      </div>
    </a>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return research.filter((item) => {
      const matchesTopic = topic === "All" || item.topic === topic;
      if (!matchesTopic) return false;
      if (!q) return true;
      const haystack = [
        item.title,
        item.authors.join(" "),
        item.institution,
        item.country,
        item.topic,
        item.type,
        String(item.year),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, topic]);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
              A
            </span>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Afri<span className="text-brand-600">sabi</span>
            </span>
          </a>
          <span className="hidden text-sm text-gray-500 sm:block">
            Free African research, for everyone
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6">
        <section className="py-10 text-center sm:py-14">
          <h1 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
            Free African research,{" "}
            <span className="text-brand-600">open to everyone</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
            Search free full-text papers, theses and journals from universities
            and researchers across Africa. No paywalls, no sign-up.
          </p>

          <div className="relative mx-auto mt-8 max-w-xl">
            <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
              <SearchIcon />
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, author, institution or country…"
              aria-label="Search research"
              className="w-full rounded-full border border-brand-200 bg-white py-3.5 pl-12 pr-4 text-base shadow-sm outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {TOPICS.map((t) => {
              const active = topic === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  aria-pressed={active}
                  className={
                    active
                      ? "rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
                      : "rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50 hover:text-brand-800"
                  }
                >
                  {t}
                </button>
              );
            })}
          </div>
        </section>

        <section className="pb-16">
          <p className="mb-4 text-sm text-gray-500" aria-live="polite">
            {results.length}{" "}
            {results.length === 1 ? "result" : "results"}
            {topic !== "All" ? ` in ${topic}` : ""}
            {query.trim() ? ` for “${query.trim()}”` : ""}
          </p>

          {results.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {results.map((item) => (
                <ResearchCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-6 py-14 text-center">
              <p className="text-lg font-semibold text-gray-900">
                No research found
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                Try a different search term, or clear the topic filter to see
                everything in the library.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTopic("All");
                }}
                className="mt-5 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Clear search and filters
              </button>
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-brand-100 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-sm text-gray-500 sm:flex-row sm:px-6 sm:text-left">
          <p>
            <span className="font-semibold text-gray-900">
              Afri<span className="text-brand-600">sabi</span>
            </span>{" "}
            — a simple library for free African research.
          </p>
          <p>Every item links to its free full text.</p>
        </div>
      </footer>
    </>
  );
}
