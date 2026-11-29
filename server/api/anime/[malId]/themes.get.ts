import { API } from "~~/enums/myanimelist";

const cacheGroup = "getAnimeInfo";
const cacheName = "themes";

export default defineCachedEventHandler(async (event) => {
  const malId = getRouterParam(event, "malId");
  const config = useRuntimeConfig(event);
  const data = await $fetch<AnimeThemes>(`${API.BASE}/anime/${malId}?fields=opening_themes,ending_themes`, {
    query: {
      fields: "opening_themes,ending_themes"
    },
    headers: {
      "X-MAL-CLIENT-ID": config.myanimelist.clientId
    }
  }).catch(() => null);
  return data;
}, {
  swr: false,
  maxAge: 60 * 60 * 24 * 7, // 1 week in seconds
  group: cacheGroup,
  name: cacheName,
  getKey: event => getRouterParam(event, "malId")!
});
