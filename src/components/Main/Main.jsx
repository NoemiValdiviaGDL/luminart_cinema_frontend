// src/components/Main/Main.jsx
import React, { useRef, useState } from "react";
import "./main.css";
import MovieCard from "../MovieCard/MovieCard.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";

function Main({ movies = [] }) {
  const rowRef = useRef(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount =
        direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
      rowRef.current.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="main-content">
      <section className="movies-section">
        <div className="movies-section__header">
          <h2 className="movies-section__title">Títulos Destacados</h2>
          <div className="movies-section__controls">
            <button
              className="movies-section__btn"
              onClick={() => handleScroll("left")}
            >
              &#10094;
            </button>
            <button
              className="movies-section__btn"
              onClick={() => handleScroll("right")}
            >
              &#10095;
            </button>
          </div>
        </div>

        <div className="movies-row" ref={rowRef}>
          {movies && movies.length > 0 ? (
            movies.map((movie, index) => (
              <div key={movie.id || index} className="movies-row__item">
                <MovieCard
                  movie={movie}
                  onClick={(movieData) => setSelectedMovie(movieData)}
                />
              </div>
            ))
          ) : (
            <p className="movies-section__empty">Cargando obras de arte...</p>
          )}
        </div>
      </section>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </main>
  );
}

export default Main;
