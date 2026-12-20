# Afrisabi

### Free African research, open to everyone.

Afrisabi is a simple, mobile-first library for free African research. It helps
anyone find free full-text African papers, theses and journals by country and
by topic, starting from a big clickable map of Africa.

**Live demo:** https://afrisabi.vercel.app
**Repository:** https://github.com/Moxane123/afrisabi

> Built for **Zura Hack: Beta Edition** (Social Impact track).
> Zura Hack was pivotal in bringing Afrisabi to life. The hackathon gave this
> idea a deadline, a track that fits it perfectly, and the push to turn a
> long-standing frustration into a working product people can actually use.
> Thank you to the Zura team for creating that spark. #zurahack @zura_hack

---

## The problem

Africa produces a huge amount of valuable research every year, in universities,
teaching hospitals, agricultural institutes and policy think tanks across the
continent. But finding that research is hard:

- **Paywalls.** Much of the world's research sits behind subscriptions that
  students and independent researchers in Africa often cannot afford.
- **Scattered sources.** Free African research exists, in institutional
  repositories, African journals and open-access archives, but it is spread
  across hundreds of websites with no single front door.
- **Poor discoverability.** A student in Kano looking for Nigerian research on
  malaria prevention, or a farmer cooperative in Eldoret looking for Kenyan
  research on drought-tolerant maize, has no simple way to ask: "What free
  research exists from my country, on my topic?"
- **Local knowledge gets overlooked.** Because local research is hard to find,
  people default to studies from other continents that may not fit African
  realities, climates, crops, health systems or economies.

The knowledge is there. The access layer is missing.

## The solution

Afrisabi is that access layer: a clean, fast, free library of African research
that anyone can use on any phone, with no sign-up and no paywall.

### How it works

1. **Overview.** You land on a big map of Africa, with countries named on
   their territories. Countries with research in the library are highlighted
   in green.
2. **Pick a country.** Tap Egypt, Nigeria, Kenya, anywhere on the map. The
   map is the navigation, so exploring feels like exploring the continent
   itself.
3. **Search and pick a topic.** The country page asks what you are looking
   for: a search bar, plus topic buttons (Health, Agriculture, Education,
   Climate, Economy, Technology) with live counts for that country.
4. **Read for free.** Every result card shows the title, authors, institution,
   country, year and type (Journal / Thesis / Preprint), with a green
   **Free Full Text** badge. One tap opens the free full text in a new tab.
5. **Or search everything.** The Library section below the map searches across
   all countries and topics at once.

### Features

- Clickable SVG map of Africa with all 55 countries and territories, named
  labels, keyboard support and screen-reader labels
- Country pages with per-country search and topic filtering with counts
- Full-library search across title, author, institution, country, topic,
  type and year
- Topic filters: Health, Agriculture, Education, Climate, Economy, Technology
- Green "Free Full Text" badge on every item, so free access is never in doubt
- Mobile-first, clean and modern design with a soft green accent
- No authentication, no backend, no database. The whole library is a static
  site, so it is fast, cheap to host and easy to maintain
- Quick country shortcuts for small countries that are hard to tap on a map

## Who it is for

- **Students** who need African sources for projects and theses but cannot
  afford journal subscriptions
- **Researchers and lecturers** who want their work, and their peers' work,
  to be found and read
- **Farmers, health workers, teachers and community organisations** looking
  for evidence that fits their local reality
- **Journalists, founders and policymakers** who need African data and
  African answers, fast
- **Anyone curious** about what Africa is researching, country by country

## Architecture

Afrisabi is deliberately simple. It is a fully static Next.js application:
all research data lives in a local JSON file, the map is generated from real
country-border GeoJSON into lightweight SVG paths, and every interaction
(search, topic filtering, country selection) happens instantly in the browser.
There is no server to maintain and no database to secure.

```
┌──────────────────────────────────────────────────────────────┐
│                        User (any phone)                      │
└──────────────────────────────┬───────────────────────────────┘
                               │  tap a country / search / filter
┌──────────────────────────────▼───────────────────────────────┐
│                    Next.js app (static)                      │
│                                                              │
│   app/page.js          Overview map, country pages, library  │
│   components/          AfricaMap: clickable SVG map of       │
│     AfricaMap.js       Africa with named country territories │
│   data/research.json   The library: research entries         │
│   data/africa-map.json Simplified SVG paths for 55 countries │
└──────────────────────────────┬───────────────────────────────┘
                               │  deploy
┌──────────────────────────────▼───────────────────────────────┐
│                     Vercel (hosting / CDN)                   │
└──────────────────────────────────────────────────────────────┘
```

### Project structure

```
afrisabi/
├── app/
│   ├── globals.css        Global styles and Tailwind layers
│   ├── layout.js          Root layout and page metadata
│   └── page.js            Overview, country view and library UI
├── components/
│   └── AfricaMap.js       Clickable SVG map of Africa
├── data/
│   ├── africa-map.json    Simplified country border paths + labels
│   └── research.json      Research entries (the library catalogue)
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.js     Soft green brand palette and typography
└── package.json
```

### Data model

Each research entry in `data/research.json` looks like this:

```json
{
  "id": 1,
  "title": "Community Health Workers and Malaria Prevention in Rural Nigeria",
  "authors": ["Amina Bello", "Chinedu Okafor"],
  "institution": "University of Ibadan",
  "country": "Nigeria",
  "year": 2024,
  "type": "Journal",
  "topic": "Health",
  "url": "https://www.ajol.info"
}
```

`type` is one of `Journal`, `Thesis` or `Preprint`. `topic` is one of
`Health`, `Agriculture`, `Education`, `Climate`, `Economy` or `Technology`.
`url` points to the publication. The catalogue holds real publications from
1987 to today across 19 African countries, gathered from Europe PMC and
Crossref metadata, and grows with time: every published paper by an African
person, for African people, belongs in Afrisabi.

## Tech stack and skills used

- **Next.js 15** (App Router) and **React 19** for the application
- **Tailwind CSS 3** for the mobile-first design system and soft green palette
- **JavaScript (ES2023)** throughout, with React hooks for state
  (`useState`, `useMemo`) powering instant search and filtering
- **SVG** for the interactive map: country borders were simplified from
  GeoJSON with the Douglas–Peucker algorithm and projected into a single
  lightweight, tappable, accessible map component
- **JSON** as the data layer, keeping the product backend-free
- **Framer Motion** for scroll reveals and page motion, plus a pointer-driven
  3D tilt on the map and pulsing highlighted countries
- **Git and GitHub** for version control and open collaboration
- **Vercel** for production deployment and global CDN hosting
- Product skills: problem framing, information architecture (map-first
  navigation), UI/UX design, accessibility (keyboard and screen-reader
  support on the map), and rapid prototyping under hackathon time pressure

## Getting started

```bash
git clone https://github.com/Moxane123/afrisabi.git
cd afrisabi
npm install
npm run dev
```

Then open http://localhost:3000.

To build for production:

```bash
npm run build
npm start
```

### Adding research

Add an entry to `data/research.json` following the data model above, with the
URL of the free full text. The map highlight, country page, topic counts and
library search update automatically. Contributions of verified open-access
African research are very welcome.

## The plan forward

Afrisabi today is the front door. The roadmap turns it into the library
Africa deserves:

1. **Catalogue at scale.** Grow from the first hundred-plus real records
   (1987 to today) to thousands of verified open-access records, starting
   with African Journals Online (AJOL),
   university institutional repositories and open-access archives, growing
   from dozens of entries to thousands, across all 54 African countries.
2. **Automated ingestion.** Pipelines that harvest metadata from open-access
   sources (OAI-PMH, Crossref, OpenAlex) so the catalogue stays fresh
   without manual entry.
3. **Richer discovery.** Filter by year, institution and research type;
   full-text search; "related research" suggestions; and saved reading lists.
4. **For researchers.** A simple submission flow so African researchers can
   list their free full-text work and be discovered, with author and
   institution pages.
5. **Low-bandwidth first.** Offline-friendly reading, lightweight pages and
   data-saving design, because access in Africa must work on real African
   internet conditions.
6. **Languages.** Interface and search in major African languages, starting
   with French, Arabic, Swahili and Hausa, so the library speaks to the whole
   continent.
7. **Community and partnerships.** Work with universities, libraries and
   student communities to curate country collections and bring Afrisabi into
   classrooms.

The long-term vision: when anyone anywhere asks "what does African research
say about this?", Afrisabi is the first place they look, and the answer is
always free.

## Socials

Follow the build and the builder:

- **X (Twitter):** [@banji_io](https://x.com/banji_io)
- **GitHub:** [Moxane123](https://github.com/Moxane123)
- **Live product:** https://afrisabi.vercel.app

Built for **Zura Hack: Beta Edition**. Follow the hackathon at
[@zura_hack](https://x.com/zura_hack) and join the conversation with
**#zurahack**.

## Acknowledgements

- **Zura Hack** and the Zura team, whose Beta Edition hackathon was pivotal
  in building Afrisabi. The Social Impact track, the deadline and the
  community turned an idea into a shipped product.
- The African universities, journals and open-access archives whose free
  research makes a library like this possible.
- Open country-border data from the Natural Earth dataset via the
  `datasets/geo-countries` project.

## Author

**Oyebanji Israel** ([@banji_io](https://x.com/banji_io)) — video creative and
builder working across AI, Web3 and real-world assets, building in public.

## Licence

Released for learning and community benefit. Research entries link to their
original sources; all rights in the underlying papers remain with their
authors and publishers.
