"use client";

import { useMemo, useRef, useState } from "react";
import research from "../data/research.json";
import AfricaMap, { displayName } from "../components/AfricaMap";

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

function TopicChips({ topic, setTopic, counts }) {
  return (
    <div className="flex flex-wrap gap-2">
      {TOPICS.map((t) => {
        const active = topic === t;
        const count = counts ? counts[t] || 0 : null;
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
            {count !== null && (
              <span className={active ? "ml-1.5 text-brand-100" : "ml-1.5 text-gray-400"}>
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function SearchBar({ query, setQuery, placeholder }) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
        <SearchIcon />
      </div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-full border border-brand-200 bg-white py-3.5 pl-12 pr-4 text-base shadow-sm outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
      />
    </div>
  );
}

function filterItems(items, query, topic) {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (topic !== "All" && item.topic !== topic) return false;
    if (!q) return true;
    return [item.title, item.authors.join(" "), item.institution, item.country, item.topic, item.type, String(item.year)]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

export default function Home() {
  const [view, setView] = useState("overview"); // "overview" | "country"
  const [country, setCountry] = useState(null);

  // Library (all research) state
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");

  // Country view state
  const [countryQuery, setCountryQuery] = useState("");
  const [countryTopic, setCountryTopic] = useState("All");

  const topRef = useRef(null);

  const countsByCountry = useMemo(() => {
    const counts = {};
    for (const item of research) counts[item.country] = (counts[item.country] || 0) + 1;
    return counts;
  }, []);

  const countriesWithResearch = useMemo(
    () => Object.keys(countsByCountry).sort(),
    [countsByCountry]
  );

  const countryItems = useMemo(
    () => (country ? research.filter((i) => i.country === country) : []),
    [country]
  );

  const countryTopicCounts = useMemo(() => {
    const counts = { All: countryItems.length };
    for (const item of countryItems) counts[item.topic] = (counts[item.topic] || 0) + 1;
    return counts;
  }, [countryItems]);

  const countryResults = useMemo(
    () => filterItems(countryItems, countryQuery, countryTopic),
    [countryItems, countryQuery, countryTopic]
  );

  const libraryResults = useMemo(
    () => filterItems(research, query, topic),
    [query, topic]
  );

  function openCountry(name) {
    setCountry(name);
    setCountryQuery("");
    setCountryTopic("All");
    setView("country");
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  function backToOverview() {
    setView("overview");
    requestAnimationFrame(() =>
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-brand-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button type="button" onClick={backToOverview} className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
              A
            </span>
            <span className="text-xl font-bold tracking-tight text-gray-900">
              Afri<span className="text-brand-600">sabi</span>
            </span>
          </button>
          <nav className="flex items-center gap-1 text-sm font-medium">
            <button
              type="button"
              onClick={backToOverview}
              className={
                view === "overview"
                  ? "rounded-full bg-brand-50 px-3.5 py-1.5 text-brand-800"
                  : "rounded-full px-3.5 py-1.5 text-gray-600 hover:text-brand-800"
              }
            >
              Overview
            </button>
            <a
              href="#library"
              onClick={() => setView("overview")}
              className="rounded-full px-3.5 py-1.5 text-gray-600 hover:text-brand-800"
            >
              Library
            </a>
          </nav>
        </div>
      </header>

      <main ref={topRef} className="mx-auto w-full max-w-6xl flex-1 scroll-mt-20 px-4 sm:px-6">
        {view === "country" && country ? (
          <section className="py-8 sm:py-12">
            <button
              type="button"
              onClick={backToOverview}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-900"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to the map
            </button>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Research from <span className="text-brand-600">{displayName(country)}</span>
            </h1>
            <p className="mt-2 max-w-xl text-base text-gray-600">
              {countryItems.length > 0
                ? "Search, or pick a topic to explore free full-text research from this country."
                : "No research from this country in the library yet. Try a neighbouring country on the map, or browse the full library below."}
            </p>

            <div className="mt-7 max-w-xl">
              <SearchBar
                query={countryQuery}
                setQuery={setCountryQuery}
                placeholder={`Search research from ${displayName(country)}…`}
              />
            </div>

            <div className="mt-5">
              <p className="mb-2.5 text-sm font-semibold text-gray-900">Pick a topic</p>
              <TopicChips topic={countryTopic} setTopic={setCountryTopic} counts={countryTopicCounts} />
            </div>

            <p className="mb-4 mt-8 text-sm text-gray-500" aria-live="polite">
              {countryResults.length} {countryResults.length === 1 ? "result" : "results"}
              {countryTopic !== "All" ? ` in ${countryTopic}` : ""}
              {countryQuery.trim() ? ` for “${countryQuery.trim()}”` : ""}
            </p>

            {countryResults.length > 0 ? (
              <div className="grid gap-4 pb-16 sm:grid-cols-2">
                {countryResults.map((item) => (
                  <ResearchCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="mb-16 rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-6 py-14 text-center">
                <p className="text-lg font-semibold text-gray-900">Nothing here yet</p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                  {countryItems.length > 0
                    ? "Try a different topic or search term for this country."
                    : `We have not added free research from ${displayName(country)} yet. Explore a country highlighted on the map instead.`}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={backToOverview}
                    className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                  >
                    Back to the map
                  </button>
                  {countryItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setCountryQuery("");
                        setCountryTopic("All");
                      }}
                      className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50"
                    >
                      Clear search and topics
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        ) : (
          <>
            <section className="py-10 text-center sm:py-14">
              <h1 className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl">
                Free African research,{" "}
                <span className="text-brand-600">open to everyone</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
                Start with the map. Tap a country to explore its free full-text
                papers, theses and journals by topic. No paywalls, no sign-up.
              </p>
              <div className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-brand-50 px-3 py-4 ring-1 ring-inset ring-brand-100">
                  <p className="text-2xl font-bold text-brand-800">{research.length}</p>
                  <p className="text-xs font-medium text-gray-500">Research items</p>
                </div>
                <div className="rounded-2xl bg-brand-50 px-3 py-4 ring-1 ring-inset ring-brand-100">
                  <p className="text-2xl font-bold text-brand-800">{countriesWithResearch.length}</p>
                  <p className="text-xs font-medium text-gray-500">Countries</p>
                </div>
                <div className="rounded-2xl bg-brand-50 px-3 py-4 ring-1 ring-inset ring-brand-100">
                  <p className="text-2xl font-bold text-brand-800">{TOPICS.length - 1}</p>
                  <p className="text-xs font-medium text-gray-500">Topics</p>
                </div>
              </div>
            </section>

            <section aria-label="Overview map" className="pb-4">
              <div className="rounded-3xl border border-brand-100 bg-white p-4 shadow-sm sm:p-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
                  <h2 className="text-lg font-bold text-gray-900">Overview</h2>
                  <p className="text-sm text-gray-500">Tap a country to explore its research</p>
                </div>
                <div className="mx-auto max-w-2xl">
                  <AfricaMap counts={countsByCountry} selected={country} onSelect={openCountry} />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-sm bg-brand-300 ring-1 ring-brand-200" />
                    Research available
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-sm bg-[#e7f0e9] ring-1 ring-brand-100" />
                    Coming soon
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2.5 text-sm font-semibold text-gray-900">
                  Or jump straight to a country with research
                </p>
                <div className="flex flex-wrap gap-2">
                  {countriesWithResearch.map((name) => (
                    <button
                      key={name}
                      type="button"
                      onClick={() => openCountry(name)}
                      className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-600 hover:text-white"
                    >
                      {displayName(name)}
                      <span className="ml-1.5 text-xs opacity-60">{countsByCountry[name]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section id="library" className="scroll-mt-24 py-12">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Library</h2>
              <p className="mt-1.5 text-base text-gray-600">
                Search everything, across all countries and topics.
              </p>
              <div className="mt-6 max-w-xl">
                <SearchBar
                  query={query}
                  setQuery={setQuery}
                  placeholder="Search by title, author, institution or country…"
                />
              </div>
              <div className="mt-5">
                <TopicChips topic={topic} setTopic={setTopic} />
              </div>
              <p className="mb-4 mt-8 text-sm text-gray-500" aria-live="polite">
                {libraryResults.length} {libraryResults.length === 1 ? "result" : "results"}
                {topic !== "All" ? ` in ${topic}` : ""}
                {query.trim() ? ` for “${query.trim()}”` : ""}
              </p>
              {libraryResults.length > 0 ? (
                <div className="grid gap-4 pb-4 sm:grid-cols-2">
                  {libraryResults.map((item) => (
                    <ResearchCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-6 py-14 text-center">
                  <p className="text-lg font-semibold text-gray-900">No research found</p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                    Try a different search term, or clear the topic filter.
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
          </>
        )}
      </main>

      <footer className="border-t border-brand-100 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center text-sm text-gray-500 sm:flex-row sm:px-6 sm:text-left">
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
