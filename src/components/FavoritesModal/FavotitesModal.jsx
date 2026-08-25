// src/components/FavoritesModal/FavoritesModal.jsx
import React, { useState } from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";
import { getFavorites } from "../../utils/favorites.js";
import "./favorites-modal.css";

function FavoritesModal({ onClose }) {
  const [favMovies, setFavMovies] = useState(() => getFavorites());
  const [selectedMovie, setSelectedMovie] = useState(null);

  const handleCloseMovieDetail = () => {
    setSelectedMovie(null);
    setFavMovies(getFavorites());
  };

  return (
    <div className="favorites-modal-overlay" onClick={onClose}>
      <div
        className="favorites-modal__container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="favorites-modal__header">
          <h2>★ Mis Películas Favoritas</h2>
          <button className="favorites-modal__close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="favorites-modal__grid">
          {favMovies.length > 0 ? (
            favMovies.map((movie) => (
              <div key={movie.id} className="favorites-modal__grid-item">
                <MovieCard movie={movie} onClick={setSelectedMovie} />
              </div>
            ))
          ) : (
            <p className="favorites-modal__empty">
              Aún no has guardado películas en tus favoritos.
            </p>
          )}
        </div>

        {selectedMovie && (
          <MovieModal movie={selectedMovie} onClose={handleCloseMovieDetail} />
        )}
      </div>
    </div>
  );
}

export default FavoritesModal;
