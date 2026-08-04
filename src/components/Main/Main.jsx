import React, { useRef } from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import "./Main.css";

function Main({ movies = [] }) {
  const rowRef = useRef(null);

  // Función opcional para desplazar con botones si los deseas agregar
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
    <main className="main-content" id="peliculas">
      <section className="movies-section">
        <div className="movies-section__header">
          <h2 className="movies-section__title">Títulos Destacados</h2>
          <div className="movies-section__controls">
            <button
              className="movies-section__btn"
              onClick={() => handleScroll("left")}
              aria-label="Desplazar a la izquierda"
            >
              &#10094;
            </button>
            <button
              className="movies-section__btn"
              onClick={() => handleScroll("right")}
              aria-label="Desplazar a la derecha"
            >
              &#10095;
            </button>
          </div>
        </div>
        <div className="movies-row" ref={rowRef}>
          {movies && movies.length > 0 ? (
            movies.map((movie, index) => (
              <div key={movie.id || index} className="movies-row__item">
                <MovieCard movie={movie} />
              </div>
            ))
          ) : (
            <p className="movies-section__empty">Cargando obras de arte...</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Main;
