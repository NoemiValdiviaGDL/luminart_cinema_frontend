import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import fightClubImg from "../../images/fight-club.jpg";
import spaceOdiseyImg from "../../images/space-odisey.jpg";
import midSommarImg from "../../images/midsommar.jpg";
import fearImg from "../../images/fear.jpg";
import { logout } from "../../utils/auth";
import Catalog from "../Catalog/Catalog.jsx";
import MovieModal from "../MovieModal/MovieModal.jsx";
import "./hero-banner.css";

const FEATURED_CULT_MOVIES = [
  {
    id: 2001,
    title: "2001: A Space Odyssey",
    director: "Stanley Kubrick",
    tag: "OBRA MAESTRA",
    overview:
      "Una odisea visual que redefinió los límites del cine de ciencia ficción y la narrativa existencial.",
    description:
      "Una odisea visual que redefinió los límites del cine de ciencia ficción y la narrativa existencial.",
    backdrop: spaceOdiseyImg,
    release_date: "1968-04-02",
    vote_average: 8.3,
  },
  {
    id: 493922,
    title: "Midsommar",
    director: "Ari Aster",
    tag: "HORROR PSICOLÓGICO",
    overview:
      "El terror no siempre se esconde en la oscuridad. Un ritual pagano bajo el sol de medianoche sueco.",
    description:
      "El terror no siempre se esconde en la oscuridad. Un ritual pagano bajo el sol de medianoche sueco.",
    backdrop: midSommarImg,
    release_date: "2019-07-03",
    vote_average: 7.2,
  },
  {
    id: 550,
    title: "Fight Club",
    director: "David Fincher",
    tag: "CINE DE CULTO",
    overview:
      "Un viaje caótico a través de la insatisfacción consumista y el nacimiento de una anarquía psicológica.",
    description:
      "Un viaje caótico a través de la insatisfacción consumista y el nacimiento de una anarquía psicológica.",
    backdrop: fightClubImg,
    release_date: "1999-10-15",
    vote_average: 8.4,
  },
  {
    id: 1878,
    title: "Fear and Loathing in Las Vegas",
    director: "Terry Gilliam",
    tag: "CINE PSICODÉLICO",
    overview:
      "Un periodista y su psicótico abogado viajan a Las Vegas en un descapotable rojo, propulsados por un arsenal de sustancias y un salvaje cinismo americano.",
    description:
      "Un periodista y su psicótico abogado viajan a Las Vegas en un descapotable rojo, propulsados por un arsenal de sustancias y un salvaje cinismo americano.",
    backdrop: fearImg,
    release_date: "1998-05-22",
    vote_average: 7.2,
  },
];

function HeroBanner({ onLogout, movies = [] }) {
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
          <Link to="/" className="hero-banner__nav-link">
            Inicio
          </Link>
          <button
            type="button"
            className="hero-banner__nav-link hero-banner__catalog-btn"
            onClick={() => setIsCatalogOpen(true)}
          >
            Catálogo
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
