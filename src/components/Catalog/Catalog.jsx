import React, { useState, useEffect } from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import MovieSearch from "../MovieSearch/MovieSearch.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";
import {
  searchMovies,
  getMoviesByGenre,
  getMovieById,
  getMoviesByDirector,
  getMoviesByKeyword,
  getMoviesByCompany,
  getCuratedCinephileMovies,
} from "../../services/tmdb.js";
import "./catalog.css";

export const CATEGORIES = [
  { id: "18", label: "Drama", type: "genre" },
  { id: "53", label: "Thriller / Suspenso", type: "genre" },
  { id: "878", label: "Ciencia Ficción", type: "genre" },
  { id: "27", label: "Terror", type: "genre" },
  {
    id: "dark-comedy",
    label: "Comedia Oscura",
    type: "keyword",
    keywordId: "10183",
  },

  {
    id: "cult-classic",
    label: "Cine de Culto",
    type: "keyword",
    keywordId: "9840",
  },
  { id: "a24", label: "A24 Studio", type: "company", companyId: "41077" },
];

function Catalog({ movies = [] }) {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [catalogMovies, setCatalogMovies] = useState(movies);
  const [isLoading, setIsLoading] = useState(false);

  // En Catalog.jsx
  useEffect(() => {
    const fetchCatalogData = async () => {
      setIsLoading(true);

      if (searchTerm.trim() !== "") {
        // Ejecutamos ambas búsquedas al mismo tiempo
        const [titleResults, directorResults] = await Promise.all([
          searchMovies(searchTerm),
          getMoviesByDirector(searchTerm),
        ]);

        // Fusionamos los resultados evitando duplicados por ID de película
        const combinedMap = new Map();

        // Agregamos primero los de director
        directorResults.forEach((m) => {
          if (m && m.id) combinedMap.set(m.id, m);
        });

        // Agregamos los de título
        titleResults.forEach((m) => {
          if (m && m.id) combinedMap.set(m.id, m);
        });

        setCatalogMovies(Array.from(combinedMap.values()));
      } else if (selectedGenre !== "all") {
        const activeCat = CATEGORIES.find((cat) => cat.id === selectedGenre);

        if (activeCat?.type === "keyword") {
          const results = await getMoviesByKeyword(activeCat.keywordId);
          setCatalogMovies(results);
        } else if (activeCat?.type === "company") {
          const results = await getMoviesByCompany(activeCat.companyId);
          setCatalogMovies(results);
        } else {
          const results = await getMoviesByGenre(selectedGenre);
          setCatalogMovies(results);
        }
      } else {
        setCatalogMovies(movies);
      }

      setIsLoading(false);
    };

    const timer = setTimeout(() => {
      fetchCatalogData();
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedGenre, movies]);

  return (
    <section className="catalog" id="catalogo">
      <div className="catalog__header">
        <h2 className="catalog__title">Explorar Catálogo</h2>
        <MovieSearch
          onSearch={(term) => setSearchTerm(term)}
          onSelectGenre={(genreId) => setSelectedGenre(genreId)}
        />
      </div>

      <div className="catalog__grid">
        {isLoading ? (
          <p className="catalog__empty">
            Cargando obras de la base de datos...
          </p>
        ) : catalogMovies.length > 0 ? (
          catalogMovies.map((movie, index) => (
            <div key={movie.id || index} className="catalog__grid-item">
              <MovieCard
                movie={movie}
                onClick={(movieData) => setSelectedMovie(movieData)}
              />
            </div>
          ))
        ) : (
          <p className="catalog__empty">
            No se encontraron películas con ese criterio.
          </p>
        )}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </section>
  );
}

export default Catalog;
