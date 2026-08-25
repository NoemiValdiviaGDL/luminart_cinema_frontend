import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { authorize, register, checkToken } from "./utils/auth";
import { getMovieById } from "./services/tmdb";
import ProtectedRoute from "./components/ProtectdRoute";
import Footer from "./components/Footer/Footer.jsx";
import Main from "./components/Main/Main.jsx";
import Preloader from "./components/Preloader/Preloader.jsx";
import HeroBanner from "./components/HeroBanner/HeroBanner.jsx";
import Login from "./components/Login/Login.jsx";
import FavoritesModal from "./components/FavoritesModal/FavotitesModal.jsx";
import Register from "./components/Register/Register.jsx";

function App() {
  const [movie, setMovie] = useState(null);
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isCheckingToken, setIsCheckingToken] = useState(true);
  const [movies, setMovies] = useState([]);
  const [isFavModalOpen, setIsFavModalOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkToken()
      .then((res) => {
        setLoggedIn(true);
        setUserEmail(res.data.email);
      })
      .catch((err) => {
        console.log("Sin sesión activa:", err);
      })
      .finally(() => {
        setIsCheckingToken(false);
      });
  }, []);
  useEffect(() => {
    const getCinephileMovies = async () => {
      const CULT_MOVIE_IDS = [
        680, 103, 550, 493922, 438631, 335984, 120467, 797, 843, 655,
      ];
      try {
        const promises = CULT_MOVIE_IDS.map((id) => getMovieById(id));

        const results = await Promise.allSettled(promises);

        const validMovies = results
          .filter((result) => result.status === "fulfilled")
          .map((result) => result.value);

        setMovies(validMovies);
      } catch (err) {
        console.error("Error general al obtener películas:", err);
      }
    };

    getCinephileMovies();
  }, []);

  const handleLogin = (email, password) => {
    return authorize(email, password).then((res) => {
      setLoggedIn(true);
      setUserEmail(res.user.email);
      navigate("/", { replace: true });
    });
  };
  const handleRegister = (email, password) => {
    return register(email, password);
  };
  if (isCheckingToken) {
    return <Preloader />;
  }
  return (
    <Routes>
      <Route
        path="/signin"
        element={
          loggedIn ? (
            <Navigate to="/" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />
      <Route
        path="/signup"
        element={
          loggedIn ? (
            <Navigate to="/signin" replace />
          ) : (
            <Register onRegister={handleRegister} />
          )
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute loggedIn={loggedIn}>
            <div className="page">
              <HeroBanner
                onSelectFavorites={() => setIsFavModalOpen(true)}
                movies={movies}
                onLogout={() => {
                  localStorage.removeItem("jwt");
                  setLoggedIn(false);
                }}
              />
              <Main movies={movies} />
              <Footer />
              {isFavModalOpen && (
                <FavoritesModal onClose={() => setIsFavModalOpen(false)} />
              )}
            </div>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
