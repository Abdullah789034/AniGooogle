import apiClient from "../api/client";

export const getUnderratedAnime = async () => {
  return apiClient.get("/anime/underrated-anime");
}

export const saveAnime = async (animeData) => {
  return apiClient.post("/anime/save-anime", animeData);
}

export const fetchAnimeImage = async (animeName) => {
  return apiClient.get("/anime/fetch-anime-img", {
    params: { anime_name: animeName },
  });
}