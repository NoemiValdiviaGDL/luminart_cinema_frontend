import axios from "axios";

const API_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const tmdbApi = axios.create({
  baseURL: API_URL,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${TOKEN}`,
  },
  params: {
    language: "es-MX",
  },
});
export const testFetchMovies = async (directorId = 138) => {
  // 138 es Tarantino por defecto
  try {
    const response = await tmdbApi.get("/discover/movie", {
      params: {
        with_crew: directorId,
        sortBy: "vote_average.desc",
      },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error al conectar con TMDb:", error);
    return [];
  }
};
