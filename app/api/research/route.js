// Open API: GET /api/research?country=Nigeria&topic=Health&decade=1990s&q=malaria
export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const index = await fetch(`${origin}/data/index.json`).then((r) => r.json());
  const chunks = await Promise.all(
    index.parts.map((part) => fetch(`${origin}/data/${part}`).then((r) => r.json()))
  );
  let items = chunks.flat();
  const country = searchParams.get("country");
  const topic = searchParams.get("topic");
  const decade = searchParams.get("decade");
  const q = (searchParams.get("q") || "").toLowerCase();
  if (country) items = items.filter((i) => i.country.toLowerCase() === country.toLowerCase());
  if (topic) items = items.filter((i) => i.topic.toLowerCase() === topic.toLowerCase());
  if (decade) {
    const start = parseInt(decade, 10);
    items = items.filter((i) => i.year >= start && i.year <= start + 9);
  }
  if (q) items = items.filter((i) => JSON.stringify(i).toLowerCase().includes(q));
  return Response.json(
    { count: items.length, results: items.slice(0, 200) },
    { headers: { "Access-Control-Allow-Origin": "*" } }
  );
}
