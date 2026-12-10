import { searchAnime } from "animeav1-scraper";

const cacheGroup = "getAnimeAV1";
const cacheName = "search";

export default defineCachedEventHandler(async (event) => {
  const { search, types } = getQuery(event) as { search: string; types?: Animeav1Media["type"][] };
  const results = await searchAnime({ query: search, ...types && { types } });
  if (!results || !results.media.length) throw createError({ status: 404, message: `Anime not found: '${search}'` });
  return results.media;
}, {
  swr: false,
  maxAge: 604800, // 1 week
  group: cacheGroup,
  name: cacheName,
  getKey: event => {
    const { search, types } = getQuery<{ search: string; types?: Animeav1Media["type"][] }>(event);
    return search + (types ? `-${types.join(",")}` : "");
  }
});
