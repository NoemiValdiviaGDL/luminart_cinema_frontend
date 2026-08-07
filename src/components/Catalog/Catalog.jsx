import React, { useState } from "react";
import "./catalog.css";
import MovieCard from "../MovieCard/MovieCard.jsx";
import MovieSearch from "../MovieSearch/MovieSearch.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";

function Catalog({ movies = [] }) {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");

  const filteredMovies = movies.filter((movie) => {
    const titleMatch = movie.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const genreMatch =
      selectedGenre === "all" ||
      movie.genres?.some((g) => g.id.toString() === selectedGenre) ||
      movie.genre_ids?.includes(Number(selectedGenre));

    return titleMatch && genreMatch;
  });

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
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => (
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
