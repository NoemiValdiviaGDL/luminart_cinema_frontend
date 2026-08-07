import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import fightClubImg from "../../images/fight-club.jpg";
import spaceOdiseyImg from "../../images/space-odisey.jpg";
import midSommarImg from "../../images/midsommar.jpg";
import fearImg from "../../images/fear.jpg";
import { Link } from "react-router-dom";
import { logout } from "../../utils/auth";
import "./hero-banner.css";

const FEATURED_CULT_MOVIES = [
  {
    title: "2001: A Space Odyssey",
    director: "Stanley Kubrick",
    tag: "OBRA MAESTRA",
    description:
      "Una odisea visual que redefinió los límites del cine de ciencia ficción y la narrativa existencial.",
    backdrop: spaceOdiseyImg,
  },
  {
    title: "Midsommar",
    director: "Ari aster",
    tag: "HORROR PSICOLÓGICO",
    description:
      "El terror no siempre se esconde en la oscuridad. Un ritual pagano bajo el sol de medianoche sueco.",
    backdrop: midSommarImg,
  },
  {
    title: "Fight Club",
    director: "David Fincher",
    tag: "CINE DE CULTO",
    description:
      "Un viaje caótico a través de la insatisfacción consumista y el nacimiento de una anarquía psicológica.",
    backdrop: fightClubImg,
  },

  {
    title: "Fear and Loathing in Las Vegas",
    director: "Terry Gilliam",
    tag: "CINE PSICODÉLICO",
    description:
      "Un periodista y su psicótico abogado viajan a Las Vegas en un descapotable rojo, propulsados por un arsenal de sustancias y un salvaje cinismo americano.",
    backdrop: fearImg,
  },
];

function HeroBanner({ onLogout }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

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
          <a href="#peliculas" className="hero-banner__nav-link">
            Catálogo
          </a>
          <button
            onClick={handleLogoutClick}
            className="hero-banner__logout-btn"
          >
            Cerrar Sesión
          </button>
        </nav>
      </header>
      <div className="hero-banner__media-container">
        <img
          key={movie.backdrop}
          src={movie.backdrop}
          alt={movie.title}
          className="hero-banner__image"
        />
        <div className="hero-banner__overlay"></div>
      </div>

      <div className="hero-banner__content">
        <span className="hero-banner__tag">
          {movie.tag} . Dirigido por {movie.director}
        </span>
        <h2 className="hero-banner__title">{movie.title}</h2>
        <p className="hero-banner__description">{movie.description}</p>
      </div>
    </section>
  );
}

export default HeroBanner;
