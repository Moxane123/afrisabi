# Afrisabi

A simple library for free African research. Search and filter free full-text
African papers, theses and journals by topic.

Built with Next.js and Tailwind CSS. No authentication, no backend, no
database. Research items live in `data/research.json`.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Add research

Add an entry to `data/research.json` with a title, authors, institution,
country, year, type (Journal / Thesis / Preprint), topic and the URL of the
free full text.
