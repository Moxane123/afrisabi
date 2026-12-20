"use client";

import countries from "../data/africa-map.json";

const SHORT_NAMES = {
  "Democratic Republic of the Congo": "DR Congo",
  "Central African Republic": "C.A.R.",
  "United Republic of Tanzania": "Tanzania",
  "Republic of the Congo": "Congo",
  "South Africa": "South Africa",
  "South Sudan": "S. Sudan",
  "Western Sahara": "W. Sahara",
  eSwatini: "Eswatini",
};

export function displayName(name) {
  return SHORT_NAMES[name] || name;
}

// Research entries use "Tanzania"; the map dataset says
// "United Republic of Tanzania". Normalise both ways.
export function countryKey(name) {
  if (name === "United Republic of Tanzania") return "Tanzania";
  if (name === "eSwatini") return "Eswatini";
  return name;
}

export default function AfricaMap({ counts, selected, onSelect }) {
  return (
    <svg
      viewBox="0 0 760 740"
      role="group"
      aria-label="Map of Africa. Select a country to browse its research."
      className="h-auto w-full select-none"
    >
      {countries.map((c) => {
        const key = countryKey(c.name);
        const count = counts[key] || 0;
        const isSelected = selected === key;
        const fill = isSelected
          ? "#20663d"
          : count > 0
            ? "#8ed3a8"
            : "#e7f0e9";
        return (
          <g key={c.code}>
            <path
              d={c.path}
              fill={fill}
              stroke="#ffffff"
              strokeWidth={isSelected ? 2 : 1.1}
              className={`map-country hover:fill-brand-400 focus:fill-brand-400 ${count > 0 && !isSelected ? "country-live" : ""}`}
              style={{ animationDelay: `${(c.labelX % 17) / 6}s` }}
              tabIndex={0}
              role="button"
              aria-label={`${displayName(c.name)}${count ? `, ${count} research ${count === 1 ? "item" : "items"}` : ", no research yet"}`}
              onClick={() => onSelect(key)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(key);
                }
              }}
            >
              <title>
                {displayName(c.name)}
                {count ? ` — ${count} research ${count === 1 ? "item" : "items"}` : ""}
              </title>
            </path>
            {c.showLabel && (
              <text
                x={c.labelX}
                y={c.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={c.area > 220 ? 17 : c.area > 110 ? 14 : 11.5}
                fontWeight={600}
                fill={isSelected ? "#ffffff" : "#1d5233"}
                className="pointer-events-none"
              >
                {displayName(c.name)}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
