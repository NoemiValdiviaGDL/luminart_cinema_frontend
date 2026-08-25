import axios from "axios";
import {
  MASTER_DIRECTORS,
  EUROPEAN_DIRECTORS,
  ASIAN_DIRECTORS,
  WOMEN_DIRECTORS,
} from "../utils/constants";

const API_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const CULT_STUDIOS = "41077|14|7405";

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

export const getMovieById = async (movieId) => {
  try {
    const res = await tmdbApi.get(`/movie/${movieId}`);
    return res.data;
  } catch (err) {
    console.error(`Error al obtener película ${movieId}:`, err);
    return null;
  }
};

export const searchMovies = async (query) => {
  if (!query) return [];
  try {
    const res = await tmdbApi.get("/search/movie", {
      params: { query, include_adult: false },
    });

    const filtered = (res.data.results || []).filter((movie) => {
      const isBlockbusterFranchise =
        /spider-man|avengers|batman|superman|transformers|fast & furious/i.test(
          movie.title,
        );
      return !isBlockbusterFranchise;
    });

    return filtered;
  } catch (err) {
    console.error("Error buscando películas:", err);
    return [];
  }
};

export const getMasterDirectorsMovies = async () => {
  const movies = await fetchMoviesFromDirectorList(MASTER_DIRECTORS);
  return movies.slice(0, 30);
};

export const getEuropeanMastersMovies = async () => {
  return await fetchMoviesFromDirectorList(EUROPEAN_DIRECTORS);
};

export const getAsianMastersMovies = async () => {
  return await fetchMoviesFromDirectorList(ASIAN_DIRECTORS);
};

export const getWomenDirectorsMovies = async () => {
  return await fetchMoviesFromDirectorList(WOMEN_DIRECTORS);
};

export const getMoviesByGenre = async (genreId) => {
  try {
    const res = await tmdbApi.get("/discover/movie", {
      params: {
        with_genres: genreId,
        "vote_count.gte": 300,
        "vote_average.gte": 7.0,
        sort_by: "vote_average.desc",
        page: 1,
      },
    });
    return res.data.results || [];
  } catch (err) {
    console.error("Error al obtener películas por género:", err);
    return [];
  }
};

export const getMoviesByDirector = async (directorName) => {
  if (!directorName || !directorName.trim()) return [];

  try {
    const personRes = await tmdbApi.get("/search/person", {
      params: { query: directorName, include_adult: false },
    });

    const results = personRes.data.results || [];
    if (results.length === 0) return [];

    const person =
      results.find((p) => p.known_for_department === "Directing") || results[0];

    if (!person) return [];

    const creditsRes = await tmdbApi.get(`/person/${person.id}/movie_credits`);
    const crew = creditsRes.data.crew || [];

    const directedMovies = crew.filter((item) => item.job === "Director");

    const formattedMovies = directedMovies.map((movie) => ({
      ...movie,
      director: person.name,
    }));

    formattedMovies.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));

    return formattedMovies;
  } catch (err) {
    console.error("Error al buscar películas por director:", err);
    return [];
  }
};

export const getDirectorByMovieId = async (movieId) => {
  try {
    const res = await tmdbApi.get(`/movie/${movieId}/credits`);
    const crew = res.data.crew || [];
    const directorObj = crew.find((member) => member.job === "Director");

    return directorObj ? directorObj.name : null;
  } catch (err) {
    console.error(
      `Error obteniendo director para la película ${movieId}:`,
      err,
    );
    return null;
  }
};

export const getCuratedCinephileMovies = async () => {
  try {
    const res = await tmdbApi.get("/discover/movie", {
      params: {
        with_companies: CULT_STUDIOS,
        "vote_average.gte": 7.2,
        "vote_count.gte": 200,
        sort_by: "popularity.desc",
      },
    });
    return res.data.results || [];
  } catch (err) {
    console.error("Error al obtener catálogo curado:", err);
    return [];
  }
};

export const getMoviesByKeyword = async (keywordId) => {
  try {
    const res = await tmdbApi.get("/discover/movie", {
      params: {
        with_keywords: keywordId,
        sort_by: "popularity.desc",
        "vote_count.gte": 100,
      },
    });
    return res.data.results || [];
  } catch (err) {
    console.error("Error al obtener películas por etiqueta:", err);
    return [];
  }
};

export const getMoviesByCompany = async (companyId) => {
  try {
    const res = await tmdbApi.get("/discover/movie", {
      params: {
        with_companies: companyId,
        sort_by: "popularity.desc",
      },
    });
    return res.data.results || [];
  } catch (err) {
    console.error("Error al obtener películas de la productora:", err);
    return [];
  }
};
const fetchMoviesFromDirectorList = async (directorsList = []) => {
  try {
    const promises = directorsList.map(async (director) => {
      const res = await tmdbApi.get(`/person/${director.id}/movie_credits`);
      const crew = res.data.crew || [];
      const directedOnly = crew.filter(
        (item) => item.job === "Director" && item.department === "Directing",
      );

      return directedOnly.map((movie) => ({
        ...movie,
        director: director.name,
      }));
    });

    const results = await Promise.all(promises);

    const allMovies = results.flat();

    const combinedMap = new Map();
    allMovies.forEach((movie) => {
      if (movie && movie.id && !combinedMap.has(movie.id)) {
        combinedMap.set(movie.id, movie);
      }
    });

    return Array.from(combinedMap.values()).sort(
      (a, b) => (b.popularity || 0) - (a.popularity || 0),
    );
  } catch (err) {
    console.error("Error al obtener películas de la lista de directores:", err);
    return [];
  }
};
