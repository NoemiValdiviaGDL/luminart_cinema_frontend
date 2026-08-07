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
export const testFetchMovies = async (personId) => {
  const res = await tmdbApi.get("/discover/movie", {
    params: { with_cast: personId },
  });
  return res.data.results;
};

export const getMovieById = async (movieId) => {
  const res = await tmdbApi.get(`/movie/${movieId}`);
  return res.data;
};
