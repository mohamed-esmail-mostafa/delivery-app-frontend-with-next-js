const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);

async function searchTheMealDb(query: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`,
      { signal: AbortSignal.timeout(3000) }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const thumb = data?.meals?.[0]?.strMealThumb;
    return typeof thumb === 'string' && thumb.startsWith('http') ? thumb : null;
  } catch {
    return null;
  }
}

async function searchWikimediaCommons(query: string): Promise<string | null> {
  try {
    const params = new URLSearchParams({
      action: 'query',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: `${query} food dish`,
      gsrlimit: '4',
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '600',
      format: 'json',
    });

    const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params.toString()}`, {
      headers: {
        'User-Agent': 'SwiftDeliverMenuImporter/1.0',
      },
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) return null;
    const data = await res.json();
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

    for (const page of pages as Array<{
      imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string }>;
    }>) {
      const info = page?.imageinfo?.[0];
      if (!info) continue;
      if (info.mime && !ALLOWED_IMAGE_MIME.has(info.mime)) continue;
      const candidate = info.thumburl || info.url;
      if (candidate && candidate.startsWith('http')) {
        return candidate;
      }
    }
    return null;
  } catch {
    return null;
  }
}

export async function suggestMealImageUrl(query: string): Promise<string | null> {
  const clean = query.trim();
  if (!clean) return null;

  const fromMealDb = await searchTheMealDb(clean);
  if (fromMealDb) return fromMealDb;

  // Try shorter last-word / core term in TheMealDB if multi-word didn't match
  const words = clean.split(/\s+/).filter((w) => w.length > 2);
  if (words.length > 1) {
    const fallbackMealDb = await searchTheMealDb(words[words.length - 1]);
    if (fallbackMealDb) return fallbackMealDb;
  }

  return searchWikimediaCommons(clean);
}

export async function suggestMealImagesBatch(
  queries: string[]
): Promise<Map<string, string | null>> {
  const unique = Array.from(new Set(queries.map((q) => q.trim()).filter(Boolean)));
  const results = new Map<string, string | null>();

  await Promise.all(
    unique.map(async (query) => {
      const url = await suggestMealImageUrl(query);
      results.set(query, url);
    })
  );

  return results;
}
