"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import AfricaMap, { displayName } from "../components/AfricaMap";
import Logo from "../components/Logo";

const TOPICS = ["All", "Health", "Agriculture", "Education", "Climate", "Economy", "Technology"];
const DECADES = ["All years", "1980s", "1990s", "2000s", "2010s", "2020s"];

const TOPIC_CARDS = [
  { name: "Health", blurb: "Malaria, maternal health, nutrition and the diseases Africa is solving", img: "/images/students.webp" },
  { name: "Agriculture", blurb: "Crops, soil, fisheries and food security from African farms", img: "/images/agriculture.webp" },
  { name: "Education", blurb: "Schools, universities and how Africa learns", img: "/images/library.webp" },
  { name: "Climate", blurb: "Drought, coasts, energy and adapting to a changing continent", img: "/images/agriculture.webp" },
  { name: "Economy", blurb: "Markets, mobile money and African enterprise", img: "/images/professor.webp" },
  { name: "Technology", blurb: "AI, solar, digital payments and African innovation", img: "/images/library.webp" },
];


const LANGS = {
  EN: { overview: "Overview", library: "Library", map: "Map", saved: "Saved",
        hero: "Africa is researching.", heroAccent: "Afrisabi makes it findable.",
        explore: "Explore the map", searchLib: "Search the library" },
  FR: { overview: "Aperçu", library: "Bibliothèque", map: "Carte", saved: "Enregistrés",
        hero: "L'Afrique fait de la recherche.", heroAccent: "Afrisabi la rend trouvable.",
        explore: "Explorer la carte", searchLib: "Chercher dans la bibliothèque" },
  AR: { overview: "نظرة عامة", library: "المكتبة", map: "الخريطة", saved: "المحفوظة",
        hero: "أفريقيا تبحث.", heroAccent: "أفريسابي يجعل البحث سهل العثور عليه.",
        explore: "استكشف الخريطة", searchLib: "ابحث في المكتبة" },
  SW: { overview: "Muhtasari", library: "Maktaba", map: "Ramani", saved: "Zilizohifadhiwa",
        hero: "Afrika inafanya utafiti.", heroAccent: "Afrisabi inaifanya ipatikane.",
        explore: "Chunguza ramani", searchLib: "Tafuta maktabani" },
  HA: { overview: "Bayani", library: "Laburare", map: "Taswira", saved: "Ajiye",
        hero: "Afirka tana bincike.", heroAccent: "Afrisabi yana sa a same shi.",
        explore: "Bincika taswira", searchLib: "Bincika laburare" },
};

const SYNONYMS = {
  maize: ["corn", "crop", "farm", "farming", "drought"],
  corn: ["maize", "crop"], farm: ["agriculture", "crop", "maize", "soil"],
  farming: ["agriculture", "crop", "soil"], sick: ["disease", "health", "malaria"],
  illness: ["disease", "health"], school: ["education", "learning", "students"],
  schools: ["education", "learning"], money: ["economy", "finance", "mobile money", "payments"],
  rain: ["climate", "drought", "flooding", "water"], water: ["irrigation", "climate", "nile"],
  phone: ["mobile", "digital", "technology"], ai: ["artificial intelligence", "technology"],
  kids: ["children", "maternal", "nutrition"], children: ["maternal", "nutrition", "health"],
};

function plainSummary(item) {
  return `In ${item.year}, researchers at ${item.institution} in ${item.country} published this ${item.type.toLowerCase()} on ${item.topic.toLowerCase()}: "${item.title}". It is part of Afrisabi's ${item.topic} collection from ${item.country}, and the full text is one tap away.`;
}

function bibtex(item) {
  const key = (item.authors[0] || "afrisabi").split(" ").pop().toLowerCase() + item.year;
  return `@article{${key},\n  title = {${item.title}},\n  author = {${item.authors.join(" and ")}},\n  year = {${item.year}},\n  url = {${item.url}}\n}`;
}

const fadeUp = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, ease: "easeOut" },
};

function SearchIcon() {
  return (
    <svg className="h-5 w-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
    </svg>
  );
}

function ResearchCard({ item, index = 0, saved, onToggleSave, onSearch }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.07 }}
      className="group relative overflow-hidden rounded-3xl border border-brand-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl"
    >
      <span className="absolute right-0 top-0 rounded-bl-2xl bg-brand-50 px-3 py-1.5 text-sm font-extrabold text-brand-800">
        {item.year}
      </span>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block pr-14">
        <h3 className="text-base font-semibold leading-snug text-gray-900 group-hover:text-brand-800 sm:text-lg">
          {item.title}
        </h3>
      </a>
      <p className="mt-2 text-sm text-gray-600">
        {item.authors.map((a, i) => (
          <span key={a}>
            {i > 0 && ", "}
            <button type="button" onClick={() => onSearch && onSearch(a)} className="hover:text-brand-700 hover:underline">{a}</button>
          </span>
        ))}
      </p>
      <p className="mt-1 text-sm text-gray-500">
        <button type="button" onClick={() => onSearch && onSearch(item.institution)} className="hover:text-brand-700 hover:underline">
          {item.institution}
        </button>{" "}
        · {item.country}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
          {item.openAccess ? "Verified Free Full Text" : "Free Full Text"}
        </span>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 ring-1 ring-inset ring-brand-100">{item.type}</span>
        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-100">{item.topic}</span>
      </div>
      {open && (
        <p className="mt-4 rounded-2xl bg-brand-50 p-4 text-sm leading-relaxed text-gray-700">
          {plainSummary(item)}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2 border-t border-brand-50 pt-4">
        <button type="button" onClick={() => setOpen(!open)} className="rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-800 transition hover:bg-brand-100">
          {open ? "Hide summary" : "Plain-language summary"}
        </button>
        <button
          type="button"
          onClick={() => onToggleSave && onToggleSave(item.id)}
          aria-pressed={saved}
          className={saved
            ? "rounded-full bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-brand-950 transition"
            : "rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-gray-700 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50"}
        >
          {saved ? "★ Saved" : "☆ Save"}
        </button>
        <button
          type="button"
          onClick={async () => {
            try { await navigator.clipboard.writeText(bibtex(item)); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
          }}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-gray-700 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50"
        >
          {copied ? "Citation copied ✓" : "Copy citation"}
        </button>
      </div>
    </motion.article>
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
                ? "rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-600/25 transition"
                : "rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50 hover:text-brand-800"
            }
          >
            {t}
            {count !== null && <span className={active ? "ml-1.5 text-brand-100" : "ml-1.5 text-gray-400"}>{count}</span>}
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

function inDecade(year, decade) {
  if (decade === "All years") return true;
  const start = parseInt(decade, 10);
  return year >= start && year <= start + 9;
}

function filterItems(items, query, topic, decade = "All years") {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    if (topic !== "All" && item.topic !== topic) return false;
    if (!inDecade(item.year, decade)) return false;
    if (!q) return true;
    const haystack = [item.title, item.authors.join(" "), item.institution, item.country, item.topic, item.type, String(item.year)]
      .join(" ")
      .toLowerCase();
    const terms = [q, ...(SYNONYMS[q] || []), ...q.split(/\s+/).flatMap((w) => SYNONYMS[w] || [])];
    return terms.some((t) => haystack.includes(t));
  });
}

export default function Home() {
  const [research, setResearch] = useState([]);
  useEffect(() => {
    fetch("/data/index.json")
      .then((r) => r.json())
      .then(({ parts }) => Promise.all(parts.map((part) => fetch(`/data/${part}`).then((r) => r.json()))))
      .then((chunks) => setResearch(chunks.flat()))
      .catch(() => {});
  }, []);
  const [view, setView] = useState("overview");
  const [country, setCountry] = useState(null);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [decade, setDecade] = useState("All years");
  const [countryQuery, setCountryQuery] = useState("");
  const [countryTopic, setCountryTopic] = useState("All");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [savedIds, setSavedIds] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [lang, setLang] = useState("EN");
  const [follows, setFollows] = useState([]);
  const [submitForm, setSubmitForm] = useState({ title: "", authors: "", institution: "", country: "", year: "", topic: "Health", url: "" });
  const [submitted, setSubmitted] = useState(false);
  const t = LANGS[lang];

  useEffect(() => {
    try {
      setSavedIds(JSON.parse(localStorage.getItem("afrisabi-saved") || "[]"));
      setFollows(JSON.parse(localStorage.getItem("afrisabi-follows") || "[]"));
    } catch {}
  }, []);
  function toggleSave(id) {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("afrisabi-saved", JSON.stringify(next)); } catch {}
      return next;
    });
  }
  function toggleFollow(name) {
    setFollows((prev) => {
      const next = prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name];
      try { localStorage.setItem("afrisabi-follows", JSON.stringify(next)); } catch {}
      return next;
    });
  }
  function searchLibrary(term) {
    setQuery(term);
    setTopic("All");
    setDecade("All years");
    setShowSaved(false);
    jumpToLibrary();
  }
  const topRef = useRef(null);

  const countsByCountry = useMemo(() => {
    const counts = {};
    for (const item of research) counts[item.country] = (counts[item.country] || 0) + 1;
    return counts;
  }, [research]);
  const countriesWithResearch = useMemo(() => Object.keys(countsByCountry).sort(), [countsByCountry]);
  const years = useMemo(() => research.map((r) => r.year), [research]);
  const minYear = years.length ? Math.min(...years) : 1987;
  const maxYear = years.length ? Math.max(...years) : 2026;
  const decadeCounts = useMemo(() => {
    const counts = {};
    for (const d of DECADES.slice(1)) counts[d] = research.filter((r) => inDecade(r.year, d)).length;
    return counts;
  }, [research]);
  const topicCounts = useMemo(() => {
    const counts = { All: research.length };
    for (const item of research) counts[item.topic] = (counts[item.topic] || 0) + 1;
    return counts;
  }, [research]);

  const countryItems = useMemo(() => (country ? research.filter((i) => i.country === country) : []), [country, research]);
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
    () => (showSaved ? research.filter((r) => savedIds.includes(r.id)) : filterItems(research, query, topic, decade)),
    [query, topic, decade, showSaved, savedIds, research]
  );
  const topInstitutions = useMemo(() => {
    const counts = {};
    for (const r of research) counts[r.institution] = (counts[r.institution] || 0) + 1;
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [research]);
  const featured = useMemo(
    () => [...research].sort((a, b) => a.year - b.year).slice(0, 2).concat([...research].sort((a, b) => b.year - a.year).slice(0, 2)),
    [research]
  );

  function scrollTop() {
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }
  function openCountry(name) {
    setCountry(name);
    setCountryQuery("");
    setCountryTopic("All");
    setView("country");
    scrollTop();
  }
  function backToOverview() {
    setView("overview");
    scrollTop();
  }
  function jumpToLibrary(nextTopic, nextDecade) {
    if (nextTopic) setTopic(nextTopic);
    if (nextDecade) setDecade(nextDecade);
    setView("overview");
    requestAnimationFrame(() =>
      document.getElementById("library")?.scrollIntoView({ behavior: "smooth", block: "start" })
    );
  }
  function onMapMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 14 });
  }

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-brand-100 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <button type="button" onClick={backToOverview} className="flex items-center gap-2.5">
            <Logo size={42} />
            <span className="text-left leading-none">
              <span className="block text-xl font-extrabold tracking-tight text-gray-900">
                Afri<span className="text-brand-600">sabi</span>
              </span>
              <span className="block text-[11px] font-medium text-gray-500">Free African research</span>
            </span>
          </button>
          <nav className="flex items-center gap-1 text-sm font-medium">
            <button type="button" onClick={backToOverview} className={view === "overview" ? "rounded-full bg-brand-50 px-3.5 py-1.5 text-brand-800" : "rounded-full px-3.5 py-1.5 text-gray-600 hover:text-brand-800"}>
              Overview
            </button>
            <a href="#map" onClick={() => setView("overview")} className="hidden rounded-full px-3.5 py-1.5 text-gray-600 hover:text-brand-800 sm:block">{t.map}</a>
            <a href="#library" onClick={() => setView("overview")} className="rounded-full px-3.5 py-1.5 text-gray-600 hover:text-brand-800">{t.library}</a>
            <button type="button" onClick={() => { setShowSaved(!showSaved); jumpToLibrary(); }} className="rounded-full bg-amber-100 px-3.5 py-1.5 font-bold text-amber-800 hover:bg-amber-200">
              ★ {t.saved} ({savedIds.length})
            </button>
            <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label="Language" className="rounded-full bg-brand-50 px-2.5 py-1.5 font-bold text-brand-800 outline-none">
              {Object.keys(LANGS).map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </nav>
        </div>
      </header>

      <main ref={topRef} className="w-full flex-1 scroll-mt-20">
        {view === "country" && country ? (
          <section>
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/students.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/70 to-brand-700/40" />
              <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
                <button type="button" onClick={backToOverview} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25">
                  ← Back to the map
                </button>
                <motion.h1 {...fadeUp} className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                  Research from {displayName(country)}
                </motion.h1>
                <button
                  type="button"
                  onClick={() => toggleFollow(country)}
                  className={follows.includes(country)
                    ? "mt-5 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-bold text-brand-950"
                    : "mt-5 rounded-full bg-white/15 px-5 py-2.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/25"}
                >
                  {follows.includes(country) ? `★ Following ${displayName(country)}` : `☆ Follow ${displayName(country)} for new research`}
                </button>
                <p className="mt-3 max-w-xl text-base text-brand-50 sm:text-lg">
                  {countryItems.length > 0
                    ? `${countryItems.length} free ${countryItems.length === 1 ? "publication" : "publications"} from ${Math.min(...countryItems.map((i) => i.year))} to ${Math.max(...countryItems.map((i) => i.year))}. Search, or pick a topic.`
                    : "No research from this country in the library yet. It is coming as the catalogue grows."}
                </p>
              </div>
            </div>

            <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <div className="max-w-xl">
                <SearchBar query={countryQuery} setQuery={setCountryQuery} placeholder={`Search research from ${displayName(country)}…`} />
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
                  {countryResults.slice(0, 60).map((item, i) => (
                    <ResearchCard key={item.id} item={item} index={i} saved={savedIds.includes(item.id)} onToggleSave={toggleSave} onSearch={searchLibrary} />
                  ))}
                </div>
              ) : (
                <div className="mb-16 rounded-3xl border border-dashed border-brand-200 bg-brand-50 px-6 py-14 text-center">
                  <p className="text-lg font-semibold text-gray-900">Nothing here yet</p>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                    {countryItems.length > 0
                      ? "Try a different topic or search term for this country."
                      : `We have not added free research from ${displayName(country)} yet. Explore a highlighted country on the map instead.`}
                  </p>
                  <button type="button" onClick={backToOverview} className="mt-5 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700">
                    Back to the map
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <>
            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
              <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
              <div className="pointer-events-none absolute -left-32 top-64 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl" />
              <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-12 sm:px-6 lg:grid-cols-2 lg:pt-20">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-800 ring-1 ring-brand-200">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
                    {minYear} to {maxYear} · {research.length} publications · {countriesWithResearch.length} countries
                  </span>
                  <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl">
                    {t.hero}
                    <span className="text-shine block">{t.heroAccent}</span>
                  </h1>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-gray-600 sm:text-lg">
                    Every published paper by African minds, for African people, from {minYear} to today,
                    in one free library. Tap a country on the map, pick a topic, read the full text.
                    No sign-up. No paywall.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href="#map" className="rounded-full bg-brand-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700">
                      Explore the map
                    </a>
                    <a href="#library" className="rounded-full bg-white px-7 py-3.5 text-base font-bold text-brand-800 ring-1 ring-inset ring-brand-200 transition hover:bg-brand-50">
                      Search the library
                    </a>
                  </div>
                  <div className="mt-9 grid max-w-md grid-cols-3 gap-3">
                    {[
                      [research.length, "Publications"],
                      [countriesWithResearch.length, "Countries"],
                      [`${maxYear - minYear}+`, "Years of research"],
                    ].map(([value, label]) => (
                      <div key={label} className="rounded-2xl bg-white px-3 py-4 text-center shadow-sm ring-1 ring-brand-100">
                        <p className="text-2xl font-extrabold text-brand-800">{value}</p>
                        <p className="text-xs font-medium text-gray-500">{label}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className="relative"
                >
                  <div className="animate-floaty overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/25 ring-1 ring-brand-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/library.webp" alt="African scholars studying in a university library" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="absolute -bottom-8 -left-4 hidden w-56 overflow-hidden rounded-3xl shadow-xl ring-4 ring-white sm:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/students.webp" alt="African students reading together" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="absolute -right-3 -top-5 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-brand-100">
                    <p className="text-xs font-medium text-gray-500">Oldest paper</p>
                    <p className="text-xl font-extrabold text-brand-800">{minYear}</p>
                  </div>
                </motion.div>
              </div>

              <div className="relative overflow-hidden border-y border-brand-100 bg-brand-900 py-3">
                <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-sm font-bold uppercase tracking-widest text-brand-100">
                  {[0, 1].map((copy) => (
                    <span key={copy} className="flex gap-10">
                      {[...TOPICS.slice(1), ...countriesWithResearch.slice(0, 8)].map((word) => (
                        <span key={`${copy}-${word}`}>{word} <span className="text-amber-400">✦</span></span>
                      ))}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* ABOUT / OVERVIEW */}
            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <div className="grid items-center gap-10 lg:grid-cols-2">
                <motion.div {...fadeUp} className="relative order-2 lg:order-1">
                  <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-brand-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/professor.webp" alt="An African professor teaching students" className="aspect-[4/3] w-full object-cover" />
                  </div>
                  <div className="absolute -bottom-6 right-6 max-w-[240px] rounded-2xl bg-brand-900 p-4 text-white shadow-xl">
                    <p className="text-sm font-semibold leading-snug">“To understand our future, we must be able to read our past.”</p>
                  </div>
                </motion.div>
                <motion.div {...fadeUp} className="order-1 lg:order-2">
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Overview</p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    This is Afrisabi.
                  </h2>
                  <p className="mt-4 leading-relaxed text-gray-600">
                    Anywhere in the world, whenever research has been published by an African person,
                    for African people, it belongs here. Famous papers and forgotten ones. Publications
                    as old as {minYear} and papers published this year. All of it, in Afrisabi, so we can
                    understand our past and build our future on it.
                  </p>
                  <p className="mt-3 leading-relaxed text-gray-600">
                    The catalogue grows with time, country by country, decade by decade, until the whole
                    continent's knowledge has one front door, and it is free for everyone.
                  </p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {[
                      ["🗺️", "Map first", "Start from the continent itself, not a search box"],
                      ["📚", "1987 to today", "History and the newest research, side by side"],
                      ["🔓", "Always free", "No sign-up, no paywall, on any phone"],
                    ].map(([icon, title, blurb]) => (
                      <div key={title} className="rounded-2xl bg-brand-50 p-4 ring-1 ring-inset ring-brand-100">
                        <p className="text-2xl">{icon}</p>
                        <p className="mt-2 font-bold text-gray-900">{title}</p>
                        <p className="mt-1 text-sm leading-snug text-gray-600">{blurb}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* MAP */}
            <section id="map" className="scroll-mt-24 bg-gradient-to-b from-white via-brand-50/70 to-white py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <motion.div {...fadeUp} className="text-center">
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-600">The continent, clickable</p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Tap a country. Enter its research.
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-gray-600">
                    Countries named on their territories, glowing where research is waiting.
                    Move your finger or mouse and the map moves with you.
                  </p>
                </motion.div>

                <motion.div {...fadeUp} className="mt-10" style={{ perspective: 1400 }}>
                  <div
                    onPointerMove={onMapMove}
                    onPointerLeave={() => setTilt({ x: 0, y: 0 })}
                    className="map-3d relative mx-auto max-w-3xl rounded-[2.5rem] border border-brand-100 bg-white p-4 shadow-2xl shadow-brand-900/10 sm:p-8"
                    style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-50/80 via-transparent to-amber-50/60" />
                    <div className="relative">
                      <AfricaMap counts={countsByCountry} selected={country} onSelect={openCountry} />
                    </div>
                    <div className="relative mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-gray-500">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-3 w-3 animate-pulse rounded-sm bg-brand-300 ring-1 ring-brand-200" />
                        Research available
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-3 w-3 rounded-sm bg-[#e7f0e9] ring-1 ring-brand-100" />
                        Coming soon
                      </span>
                    </div>
                  </div>
                </motion.div>

                <motion.div {...fadeUp} className="mt-8">
                  <p className="mb-2.5 text-center text-sm font-semibold text-gray-900">
                    Or jump straight to a country with research
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {countriesWithResearch.map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => openCountry(name)}
                        className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-inset ring-brand-200 transition hover:-translate-y-0.5 hover:bg-brand-600 hover:text-white"
                      >
                        {displayName(name)}
                        <span className="ml-1.5 text-xs opacity-60">{countsByCountry[name]}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <motion.h2 {...fadeUp} className="text-center text-3xl font-extrabold tracking-tight text-gray-900">
                How Afrisabi works
              </motion.h2>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {[
                  ["1", "Tap your country", "The map is the navigation. Egypt, Nigeria, Kenya, anywhere your curiosity lives.", "/images/students.webp"],
                  ["2", "Pick a topic", "Health, Agriculture, Education, Climate, Economy, Technology, with counts for that country.", "/images/agriculture.webp"],
                  ["3", "Read it free", "Title, authors, institution, year, and a green Free Full Text badge. One tap opens the paper.", "/images/library.webp"],
                ].map(([step, title, blurb, img], i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.12 }}
                    className="group overflow-hidden rounded-[2rem] bg-white shadow-md ring-1 ring-brand-100 transition hover:-translate-y-1.5 hover:shadow-2xl"
                  >
                    <div className="relative overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img} alt="" className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-lg font-extrabold text-white shadow-lg">
                        {step}
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-extrabold text-gray-900">{title}</h3>
                      <p className="mt-2 leading-relaxed text-gray-600">{blurb}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* TOPICS */}
            <section className="bg-brand-900 py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-widest text-amber-400">Explore by topic</p>
                    <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      What is Africa researching?
                    </h2>
                  </div>
                  <p className="max-w-sm text-brand-100">
                    Six fields, one continent, {maxYear - minYear} years of questions and answers.
                  </p>
                </motion.div>
                <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {TOPIC_CARDS.map((card, i) => (
                    <motion.button
                      key={card.name}
                      type="button"
                      onClick={() => jumpToLibrary(card.name)}
                      initial={{ opacity: 0, y: 36 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
                      className="group relative overflow-hidden rounded-[2rem] text-left shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={card.img} alt="" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-900/30 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 p-6">
                        <span className="flex items-center justify-between">
                          <span className="text-2xl font-extrabold text-white">{card.name}</span>
                          <span className="rounded-full bg-amber-400 px-3 py-1 text-sm font-extrabold text-brand-950">
                            {topicCounts[card.name] || 0}
                          </span>
                        </span>
                        <span className="mt-1.5 block text-sm leading-snug text-brand-50">{card.blurb}</span>
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>

            {/* TIMELINE */}
            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <motion.div {...fadeUp} className="text-center">
                <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Through the decades</p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                  From {minYear} to today
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-gray-600">
                  Old publications and new ones, together. Tap a decade to read that era.
                </p>
              </motion.div>
              <div className="relative mt-12">
                <div className="absolute left-0 right-0 top-6 hidden h-1 rounded-full bg-gradient-to-r from-brand-200 via-brand-400 to-amber-400 md:block" />
                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                  {DECADES.slice(1).map((d, i) => (
                    <motion.button
                      key={d}
                      type="button"
                      onClick={() => jumpToLibrary(null, d)}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="group relative rounded-3xl bg-white p-5 pt-12 text-center shadow-sm ring-1 ring-brand-100 transition hover:-translate-y-1.5 hover:shadow-xl"
                    >
                      <span className="absolute left-1/2 top-3.5 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-white bg-brand-500 shadow group-hover:bg-amber-400" />
                      <span className="block text-2xl font-extrabold text-gray-900">{d}</span>
                      <span className="mt-1 block text-sm text-gray-500">
                        {decadeCounts[d]} {decadeCounts[d] === 1 ? "publication" : "publications"}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <motion.h3 {...fadeUp} className="mt-14 text-xl font-extrabold text-gray-900">
                Oldest and newest in the library
              </motion.h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {featured.map((item, i) => (
                  <ResearchCard key={item.id} item={item} index={i} saved={savedIds.includes(item.id)} onToggleSave={toggleSave} onSearch={searchLibrary} />
                ))}
              </div>
            </section>

            {/* LIBRARY */}
            <section id="library" className="scroll-mt-24 bg-gradient-to-b from-white to-brand-50/70 py-16">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <motion.div {...fadeUp}>
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-600">The library</p>
                  <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Search everything
                  </h2>
                  <p className="mt-2 max-w-xl text-gray-600">
                    Across all countries, topics and decades, from {minYear} to {maxYear}.
                  </p>
                </motion.div>
                <div className="mt-7 max-w-xl">
                  <SearchBar query={query} setQuery={setQuery} placeholder="Search by title, author, institution or country…" />
                </div>
                <div className="mt-5">
                  <TopicChips topic={topic} setTopic={setTopic} counts={topicCounts} />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DECADES.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDecade(d)}
                      aria-pressed={decade === d}
                      className={
                        decade === d
                          ? "rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold text-brand-950 shadow transition"
                          : "rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-600 ring-1 ring-inset ring-amber-200 transition hover:bg-amber-50"
                      }
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <p className="mb-4 mt-8 text-sm text-gray-500" aria-live="polite">
                  {libraryResults.length} {libraryResults.length === 1 ? "result" : "results"}
                  {topic !== "All" ? ` in ${topic}` : ""}
                  {decade !== "All years" ? ` from the ${decade}` : ""}
                  {query.trim() ? ` for “${query.trim()}”` : ""}
                </p>
                {libraryResults.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {libraryResults.slice(0, 60).map((item, i) => (
                      <ResearchCard key={item.id} item={item} index={i} saved={savedIds.includes(item.id)} onToggleSave={toggleSave} onSearch={searchLibrary} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50 px-6 py-14 text-center">
                    <p className="text-lg font-semibold text-gray-900">No research found</p>
                    <p className="mx-auto mt-2 max-w-sm text-sm text-gray-600">
                      Try a different search, topic or decade. The catalogue grows with time.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setTopic("All");
                        setDecade("All years");
                      }}
                      className="mt-5 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                    >
                      Clear search and filters
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* SUBMIT + INSTITUTIONS + API */}
            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <motion.div {...fadeUp} className="rounded-[2rem] bg-white p-7 shadow-md ring-1 ring-brand-100">
                  <p className="text-sm font-bold uppercase tracking-widest text-brand-600">For researchers</p>
                  <h2 className="mt-2 text-2xl font-extrabold text-gray-900">List your research on Afrisabi</h2>
                  <p className="mt-2 text-gray-600">
                    Published free research by an African, for African people? Add it to the library
                    and be discovered country by country.
                  </p>
                  {submitted ? (
                    <div className="mt-6 rounded-2xl bg-brand-50 p-5 text-brand-900">
                      <p className="font-bold">Thank you. Your submission is ready to send.</p>
                      <p className="mt-1 text-sm">
                        We opened a pre-filled GitHub issue with your details. Submit it there and it
                        enters the catalogue review queue.
                      </p>
                      <button type="button" onClick={() => setSubmitted(false)} className="mt-4 rounded-full bg-brand-600 px-5 py-2 text-sm font-bold text-white">
                        Submit another
                      </button>
                    </div>
                  ) : (
                    <form
                      className="mt-6 grid gap-3"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const body = encodeURIComponent(
                          `Title: ${submitForm.title}\nAuthors: ${submitForm.authors}\nInstitution: ${submitForm.institution}\nCountry: ${submitForm.country}\nYear: ${submitForm.year}\nTopic: ${submitForm.topic}\nFree full text URL: ${submitForm.url}`
                        );
                        window.open(
                          `https://github.com/Moxane123/afrisabi/issues/new?title=${encodeURIComponent("Research submission: " + submitForm.title)}&body=${body}`,
                          "_blank"
                        );
                        setSubmitted(true);
                      }}
                    >
                      {[
                        ["title", "Paper title", true],
                        ["authors", "Authors (comma separated)", true],
                        ["institution", "Institution", true],
                        ["country", "Country", true],
                        ["year", "Year (1987 to today)", true],
                        ["url", "Free full text URL", true],
                      ].map(([field, label, required]) => (
                        <input
                          key={field}
                          required={required}
                          value={submitForm[field]}
                          onChange={(e) => setSubmitForm({ ...submitForm, [field]: e.target.value })}
                          placeholder={label}
                          aria-label={label}
                          className="w-full rounded-2xl border border-brand-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-100"
                        />
                      ))}
                      <select
                        value={submitForm.topic}
                        onChange={(e) => setSubmitForm({ ...submitForm, topic: e.target.value })}
                        aria-label="Topic"
                        className="w-full rounded-2xl border border-brand-200 px-4 py-3 outline-none focus:border-brand-500"
                      >
                        {TOPICS.slice(1).map((t2) => <option key={t2} value={t2}>{t2}</option>)}
                      </select>
                      <button type="submit" className="rounded-full bg-brand-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700">
                        Submit research
                      </button>
                    </form>
                  )}
                </motion.div>

                <div className="grid gap-6">
                  <motion.div {...fadeUp} className="rounded-[2rem] bg-brand-900 p-7 text-white shadow-md">
                    <p className="text-sm font-bold uppercase tracking-widest text-amber-400">Institutions</p>
                    <h2 className="mt-2 text-2xl font-extrabold">Where Africa's research lives</h2>
                    <p className="mt-2 text-brand-100">
                      The most represented institutions and journals in the catalogue.
                      Tap one to read everything from it.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {topInstitutions.map(([name, count]) => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => searchLibrary(name)}
                          className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur transition hover:bg-amber-400 hover:text-brand-950"
                        >
                          {name} <span className="opacity-70">· {count}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div {...fadeUp} className="rounded-[2rem] bg-white p-7 shadow-md ring-1 ring-brand-100">
                    <p className="text-sm font-bold uppercase tracking-widest text-brand-600">Open API + offline</p>
                    <h2 className="mt-2 text-2xl font-extrabold text-gray-900">Build on Afrisabi</h2>
                    <p className="mt-2 leading-relaxed text-gray-600">
                      The catalogue is open. Query it from any product, and install Afrisabi
                      as an app: it keeps working offline on low-connectivity networks.
                    </p>
                    <code className="mt-4 block overflow-x-auto rounded-2xl bg-brand-950 px-4 py-3 text-sm text-brand-100">
                      GET /api/research?country=Nigeria&amp;topic=Health
                    </code>
                    <p className="mt-3 text-sm text-gray-500">
                      Filters: country, topic, decade, q. Reading stays free forever;
                      sustainability comes from partnerships and institutional analytics,
                      never from paywalling a student.
                    </p>
                  </motion.div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="bg-brand-950 text-brand-100">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={44} />
              <span className="text-2xl font-extrabold text-white">
                Afri<span className="text-brand-300">sabi</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs leading-relaxed text-brand-200">
              A free library for African research, from {minYear} to today.
              Understand our past. Build our future.
            </p>
          </div>
          <div>
            <p className="font-bold text-white">Explore</p>
            <ul className="mt-3 space-y-2 text-brand-200">
              <li><a href="#map" onClick={() => setView("overview")} className="hover:text-white">The map</a></li>
              <li><a href="#library" onClick={() => setView("overview")} className="hover:text-white">The library</a></li>
              {TOPICS.slice(1, 4).map((t) => (
                <li key={t}>
                  <button type="button" onClick={() => jumpToLibrary(t)} className="hover:text-white">{t} research</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-white">Built in public</p>
            <ul className="mt-3 space-y-2 text-brand-200">
              <li><a href="https://x.com/banji_io" target="_blank" rel="noopener noreferrer" className="hover:text-white">X · @banji_io</a></li>
              <li><a href="https://github.com/Moxane123/afrisabi" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub · Moxane123/afrisabi</a></li>
              <li>Built for Zura Hack · #zurahack</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-sm text-brand-300">
          Afrisabi · Free African research, open to everyone
        </div>
      </footer>
    </>
  );
}
