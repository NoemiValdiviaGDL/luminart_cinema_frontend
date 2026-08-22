import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { logout } from "../../utils/auth";
import Catalog from "../Catalog/Catalog.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";
import { FEATURED_CULT_MOVIES } from "../../utils/constants.js";
import "./hero-banner.css";

function HeroBanner({ onSelecdFavorites, onLogout, movies = [] }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    if (FEATURED_CULT_MOVIES.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % FEATURED_CULT_MOVIES.length,
      );
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const movie = FEATURED_CULT_MOVIES[currentIndex];

  const handleLogoutClick = () => {
    if (typeof logout === "function") {
      logout();
    } else {
      localStorage.removeItem("jwt");
    }

    if (onLogout) {
      onLogout();
    }
    navigate("/signin", { replace: true });
  };

  return (
    <section className="hero-banner">
      <header className="hero-banner__header">
        <h1 className="hero-banner__brand-title">LUMINART CINEMA</h1>
        <nav className="hero-banner__nav">
          <button
            type="button"
            className="hero-banner__nav-link hero-banner__catalog-btn"
            onClick={() => setIsCatalogOpen(true)}
          >
            Catálogo
          </button>
          <button
            type="button"
            className="hero-banner__fav-btn"
            onClick={onSelecdFavorites}
          >
            ★ FAVORITAS
          </button>
          <button
            type="button"
            onClick={handleLogoutClick}
            className="hero-banner__logout-btn"
          >
            Cerrar Sesión
          </button>
        </nav>
      </header>

      <div
        className="hero-banner__media-container"
        style={{ cursor: "pointer" }}
        onClick={() => setSelectedMovie(movie)}
      >
        <img
          key={movie.backdrop}
          src={movie.backdrop}
          alt={movie.title}
          className="hero-banner__image"
        />
        <div className="hero-banner__overlay"></div>
      </div>

      <div
        className="hero-banner__content"
        style={{ cursor: "pointer" }}
        onClick={() => setSelectedMovie(movie)}
      >
        <span className="hero-banner__tag">
          {movie.tag} . Dirigido por {movie.director}
        </span>
        <h2 className="hero-banner__title">{movie.title}</h2>
        <p className="hero-banner__description">{movie.description}</p>
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {isCatalogOpen && (
        <div
          className="catalog-modal-overlay"
          onClick={() => setIsCatalogOpen(false)}
        >
          <div
            className="catalog-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="catalog-modal-close-btn"
              onClick={() => setIsCatalogOpen(false)}
            >
              ✕ Cerrar Catálogo
            </button>
            <Catalog movies={movies} />
          </div>
        </div>
      )}
    </section>
  );
}

export default HeroBanner;
