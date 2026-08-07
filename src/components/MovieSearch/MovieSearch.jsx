import React, { useState } from "react";
import "./movie-search.css";

const CATEGORIES = [
  { id: "all", label: "Todas" },
  { id: "18", label: "Drama" },
  { id: "53", label: "Thriller / Suspenso" },
  { id: "878", label: "Ciencia Ficción" },
  { id: "27", label: "Terror / Culto" },
  { id: "35", label: "Comedia" },
];

function MovieSearch({ onSearch, onSelectGenre }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onSelectGenre(categoryId);
  };

  return (
    <div className="movie-search" id="catalogo-search">
      <div className="movie-search__container">
        {/* Barra de entrada */}
        <div className="movie-search__input-wrapper">
          <span className="movie-search__icon">🔍</span>
          <input
            type="text"
            className="movie-search__input"
            placeholder="Buscar por título, director u obra..."
            value={searchTerm}
            onChange={handleInputChange}
          />
          {searchTerm && (
            <button
              className="movie-search__clear-btn"
              onClick={() => {
                setSearchTerm("");
                onSearch("");
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Categorías / Géneros rápidos */}
        <div className="movie-search__categories">
          <span className="movie-search__label">Filtros rápidos:</span>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              className={`movie-search__tag ${
                activeCategory === category.id ? "movie-search__tag_active" : ""
              }`}
              onClick={() => handleCategoryClick(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieSearch;
