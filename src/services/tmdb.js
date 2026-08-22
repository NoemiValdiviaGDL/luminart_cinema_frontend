import axios from "axios";
import { MASTER_DIRECTORS } from "../utils/constants";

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
  try {
    // Consultamos la filmografía como director de cada autor en paralelo
    const promises = MASTER_DIRECTORS.map(async (director) => {
      const res = await tmdbApi.get(`/person/${director.id}/movie_credits`);
      const crew = res.data.crew || [];

      return crew
        .filter((item) => item.job === "Director")
        .map((movie) => ({ ...movie, director: director.name }));
    });

    const results = await Promise.all(promises);
    const allMovies = results.flat();

    // Ordenamos por popularidad y eliminamos duplicados
    const combinedMap = new Map();
    allMovies.forEach((movie) => {
      if (movie && movie.id) combinedMap.set(movie.id, movie);
    });

    const sorted = Array.from(combinedMap.values()).sort(
      (a, b) => (b.popularity || 0) - (a.popularity || 0),
    );

    return sorted.slice(0, 30); // Devolvemos las 30 obras maestras más destacadas
  } catch (err) {
    console.error("Error al obtener películas de directores consagrados:", err);
    return [];
  }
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
    // 1. Buscar a la persona en TMDB
    const personRes = await tmdbApi.get("/search/person", {
      params: { query: directorName, include_adult: false },
    });

    const results = personRes.data.results || [];
    if (results.length === 0) return [];

    // Priorizamos a la persona cuyo departamento conocido sea Directing
    const person =
      results.find((p) => p.known_for_department === "Directing") || results[0];

    if (!person) return [];

    // 2. Obtener los créditos de esa persona
    const creditsRes = await tmdbApi.get(`/person/${person.id}/movie_credits`);
    const crew = creditsRes.data.crew || [];

    // 3. Filtrar únicamente trabajos de Director
    const directedMovies = crew.filter((item) => item.job === "Director");

    // 4. Mapear e inyectar el nombre del director
    const formattedMovies = directedMovies.map((movie) => ({
      ...movie,
      director: person.name,
    }));

    // Ordenar por popularidad
    formattedMovies.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));

    return formattedMovies;
  } catch (err) {
    console.error("Error al buscar películas por director:", err);
    return []; // Retornar array vacío para evitar bloquear la UI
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
