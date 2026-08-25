import { useState, useEffect } from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import MovieSearch from "../MovieSearch/MovieSearch.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";
import { CATEGORIES } from "../../utils/constants.js";
import {
  searchMovies,
  getMoviesByGenre,
  getMoviesByDirector,
  getMoviesByKeyword,
  getMoviesByCompany,
  getMasterDirectorsMovies,
  getEuropeanMastersMovies,
  getAsianMastersMovies,
  getWomenDirectorsMovies,
} from "../../services/tmdb.js";
import "./catalog.css";

function Catalog({ movies = [] }) {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [catalogMovies, setCatalogMovies] = useState(movies);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchCatalogData = async () => {
      setIsLoading(true);

      if (searchTerm.trim() !== "") {
        const [titleResults, directorResults] = await Promise.all([
          searchMovies(searchTerm).catch(() => []),
          getMoviesByDirector(searchTerm).catch(() => []),
        ]);

        if (!isMounted) return;

        const combinedMap = new Map();
        directorResults.forEach((m) => m?.id && combinedMap.set(m.id, m));
        titleResults.forEach((m) => m?.id && combinedMap.set(m.id, m));

        setCatalogMovies(Array.from(combinedMap.values()));
      } else if (selectedGenre !== "all") {
        const activeCat = CATEGORIES.find((cat) => cat.id === selectedGenre);

        let results = [];

        if (activeCat) {
          switch (activeCat.type) {
            case "keyword":
              results = await getMoviesByKeyword(activeCat.keywordId);
              break;
            case "company":
              results = await getMoviesByCompany(activeCat.companyId);
              break;
            case "masters":
              results = await getMasterDirectorsMovies();
              break;
            case "european_masters":
              results = await getEuropeanMastersMovies();
              break;
            case "asian_masters":
              results = await getAsianMastersMovies();
              break;
            case "women_directors":
              results = await getWomenDirectorsMovies();
              break;
            default:
              results = await getMoviesByGenre(selectedGenre);
              break;
          }
        }

        if (isMounted) setCatalogMovies(results);
      }

      if (isMounted) setIsLoading(false);
    };

    const timer = setTimeout(fetchCatalogData, 400);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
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
