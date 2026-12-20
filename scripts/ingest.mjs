// Afrisabi ingestion pipeline.
// Pulls real African-affiliated publications (1987-today) from Europe PMC
// and Crossref, merges them into data/research.json, deduplicates by title.
// Run: node scripts/ingest.mjs
import { readFileSync, writeFileSync } from "node:fs";

const COUNTRIES = [
  "Algeria","Angola","Benin","Botswana","Burkina Faso","Burundi","Cameroon",
  "Central African Republic","Chad","Comoros","Congo","Democratic Republic of the Congo",
  "Djibouti","Egypt","Equatorial Guinea","Eritrea","Eswatini","Ethiopia","Gabon",
  "Gambia","Ghana","Guinea","Guinea-Bissau","Ivory Coast","Kenya","Lesotho","Liberia",
  "Libya","Madagascar","Malawi","Mali","Mauritania","Mauritius","Morocco","Mozambique",
  "Namibia","Niger","Nigeria","Rwanda","Senegal","Sierra Leone","Somalia","South Africa",
  "South Sudan","Sudan","Tanzania","Togo","Tunisia","Uganda","Zambia","Zimbabwe",
];
const TOPIC_QUERIES = {
  Health: "malaria OR HIV OR tuberculosis OR maternal OR nutrition OR disease",
  Agriculture: "maize OR cassava OR soil OR fisheries OR livestock OR crops",
  Education: "education OR schools OR universities OR literacy",
  Climate: "climate OR drought OR renewable OR desertification OR flooding",
  Economy: "economy OR markets OR microfinance OR mobile money OR trade",
  Technology: "digital OR solar OR internet OR artificial intelligence OR mobile",
};

const path = new URL("../data/research.json", import.meta.url);
const existing = JSON.parse(readFileSync(path, "utf8"));
const seen = new Set(existing.map((e) => e.title.toLowerCase()));
const out = [...existing];

function add(entry) {
  const key = entry.title.toLowerCase();
  if (!entry.title || seen.has(key) || !entry.authors.length) return;
  if (entry.year < 1987 || entry.year > new Date().getFullYear()) return;
  seen.add(key);
  out.push(entry);
}

async function europePmc(country, topic, terms) {
  const q = `(${terms}) AND AFF:"${country}" AND FIRST_PDATE:[1987-01-01 TO 2026-12-31]`;
  const url =
    "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" +
    new URLSearchParams({ query: q, format: "json", pageSize: "5", resultType: "core", sort: "CITED desc" });
  const res = await fetch(url);
  if (!res.ok) return;
  const data = await res.json();
  for (const r of data.resultList.result) {
    const link = r.doi ? `https://doi.org/${r.doi}` : r.id ? `https://europepmc.org/article/MED/${r.id}` : null;
    if (!link) continue;
    add({
      title: (r.title || "").replace(/\s+/g, " ").replace(/\.$/, ""),
      authors: (r.authorString || "").replace(/\.$/, "").split(",").map((a) => a.trim()).filter(Boolean).slice(0, 4),
      institution: (r.affiliation || "Open-access archive").split(".")[0].replace(/^Department of [^,]+,\s*/, ""),
      country,
      year: Number(r.pubYear),
      type: r.pubType?.includes("Preprint") ? "Preprint" : "Journal",
      topic,
      url: link,
      openAccess: r.isOpenAccess === "Y",
    });
  }
}

async function crossref(country, topic) {
  const url =
    "https://api.crossref.org/works?" +
    new URLSearchParams({
      "query.title": `${topic.toLowerCase()} ${country}`,
      rows: "12",
      filter: "type:journal-article,from-pub-date:1987-01-01",
      select: "title,author,published,DOI,container-title",
    });
  const res = await fetch(url, { headers: { "User-Agent": "Afrisabi/1.0" } });
  if (!res.ok) return;
  const data = await res.json();
  for (const w of data.message.items) {
    const title = (w.title || [""])[0];
    if (!title.toLowerCase().includes(country.toLowerCase()) && !/africa/i.test(title)) continue;
    add({
      title: title.replace(/\s+/g, " ").replace(/\.$/, ""),
      authors: (w.author || []).slice(0, 4).map((a) => [a.given, a.family].filter(Boolean).join(" ")).filter(Boolean),
      institution: (w["container-title"] || ["Open-access archive"])[0],
      country,
      year: w.published?.["date-parts"]?.[0]?.[0] || 0,
      type: "Journal",
      topic,
      url: `https://doi.org/${w.DOI}`,
      openAccess: false,
    });
  }
}

function checkpoint() {
  const sorted = [...out].sort((a, b) => a.year - b.year || a.country.localeCompare(b.country));
  sorted.forEach((e, i) => (e.id = i + 1));
  const json = JSON.stringify(sorted.map(({ id, ...rest }) => ({ id, ...rest })), null, 2);
  writeFileSync(path, json);
  writeFileSync(new URL("../public/research.json", import.meta.url), json);
}

for (const country of COUNTRIES) {
  await Promise.all(
    Object.entries(TOPIC_QUERIES).flatMap(([topic, terms]) => [
      europePmc(country, topic, terms).catch(() => {}),
      crossref(country, topic).catch(() => {}),
    ])
  );
  checkpoint();
  console.log(country, "catalogue:", out.length);
}

out.sort((a, b) => a.year - b.year || a.country.localeCompare(b.country));
out.forEach((e, i) => (e.id = i + 1));
// reorder keys with id first
const final = out.map(({ id, ...rest }) => ({ id, ...rest }));
writeFileSync(path, JSON.stringify(final, null, 2));
console.log("Done:", final.length, "publications,",
  new Set(final.map((e) => e.country)).size, "countries,",
  Math.min(...final.map((e) => e.year)), "-", Math.max(...final.map((e) => e.year)));
