import React, { useEffect, useState } from "react";
import "./Movie-modal.css";
import { getDirectorByMovieId, getMoviesByDirector } from "../../services/tmdb";

function MovieModal({ movie, onClose }) {
  const [director, setDirector] = useState(movie?.director || null);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!movie?.director && movie?.id) {
      getMoviesByDirector(movie.id).then((dirName) => {
        if (dirName) setDirector(dirName);
      });
    } else if (movie?.director) {
      setDirector(movie.director);
    }
  }, [movie]);

  if (!movie) return null;

  let backdropUrl = "https://via.placeholder.com/1280x720?text=Sin+Imagen";

  if (movie.backdrop) {
    backdropUrl = movie.backdrop;
  } else if (movie.backdrop_path) {
    backdropUrl = `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`;
  } else if (movie.poster_path) {
    backdropUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
  }
  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "Año desconocido";

  return (
    <div className="movie-modal-overlay" onClick={onClose}>
      <div className="movie-modal" onClick={(e) => e.stopPropagation()}>
        <button className="movie-modal__close-btn" onClick={onClose}>
          ✕
        </button>

        <div className="movie-modal__media">
          <img
            src={backdropUrl}
            alt={movie.title}
            className="movie-modal__image"
          />
          <div className="movie-modal__media-overlay" />
          <h2 className="movie-modal__title">{movie.title || movie.name}</h2>
        </div>

        <div className="movie-modal__content">
          <div className="movie-modal__meta">
            <span className="movie-modal__badge">{releaseYear}</span>
            {director && (
              <span className="movie-modal__director">Director:{director}</span>
            )}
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
