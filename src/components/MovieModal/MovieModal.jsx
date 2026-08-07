import React, { useEffect } from "react";
import "./Movie-modal.css";

function MovieModal({ movie, onClose }) {
  // Cerrar modal al presionar la tecla Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "Año desconocido";

  return (
    <div className="movie-modal-overlay" onClick={onClose}>
      <div
        className="movie-modal"
        onClick={(e) => e.stopPropagation()} // Evita cerrar al hacer clic dentro del modal
      >
        <button className="movie-modal__close-btn" onClick={onClose}>
          ✕
        </button>

        {/* Imagen / Header del Modal */}
        <div className="movie-modal__media">
          <img
            src={backdropUrl}
            alt={movie.title}
            className="movie-modal__image"
          />
          <div className="movie-modal__media-overlay" />
          <h2 className="movie-modal__title">{movie.title || movie.name}</h2>
        </div>

        {/* Contenido / Detalles */}
        <div className="movie-modal__content">
          <div className="movie-modal__meta">
            <span className="movie-modal__badge">{releaseYear}</span>
            {movie.vote_average > 0 && (
              <span className="movie-modal__rating">
                ★ {movie.vote_average.toFixed(1)} / 10
              </span>
            )}
            {movie.runtime && (
              <span className="movie-modal__runtime">{movie.runtime} min</span>
            )}
          </div>

          <p className="movie-modal__tagline">{movie.tagline}</p>

          <div className="movie-modal__overview">
            <h3>Sinopsis</h3>
            <p>
              {movie.overview ||
                "No hay una reseña disponible en este momento para esta obra."}
            </p>
          </div>

          {movie.genres && movie.genres.length > 0 && (
            <div className="movie-modal__genres">
              {movie.genres.map((genre) => (
                <span key={genre.id} className="movie-modal__genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
