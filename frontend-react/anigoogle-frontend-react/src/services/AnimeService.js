import apiClient from "../api/client";

export const getUnderratedAnime = async () => {
  return apiClient.get("/anime/underrated-anime");
}

export const saveAnimeResults = async (animeData) => {
  const payload = Array.isArray(animeData) ? animeData : [animeData];
  return apiClient.post("/anime/save-anime", payload);
}

export const fetchAnimeImage = async (animeName) => {
  return apiClient.get("/anime/fetch-anime-img", {
    params: { anime_name: animeName },
  });
}