import React, { useEffect, useState } from "react";
import { testFetchMovies } from "./services/tmdb";
import MovieCard from "./components/MovieCard/MovieCard.jsx";
import HeroBanner from "./components/HeroBanner/HeroBanner.jsx";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./components/Login/Login.jsx";
import Register from "./components/Register/Register.jsx";
import { authorize, register, checkToken } from "./utils/auth";
import ProtectedRoute from "./components/ProtectdRoute";
import Footer from "./components/Footer/Footer.jsx";
import Main from "./components/Main/Main.jsx";
import Preloader from "./components/Preloader/Preloader.jsx";
function App() {
  const [movie, setMovie] = useState(null);
  const [loggedIn, setLoggedIn] = React.useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [isCheckingToken, setIsCheckingToken] = useState(true);
  const [movies, setMovies] = useState([]);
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
      const DIRECTORS = [
        { id: 138, name: "Quentin Tarantino" },
        { id: 240, name: "Stanley Kubrick" },
      ];

      try {
        const requests = DIRECTORS.map(async (director) => {
          const movies = await testFetchMovies(director.id);
          return movies && movies.length > 0 ? movies[0] : null;
        });

        const results = await Promise.all(requests);
        const topMovies = results.filter((movie) => movie !== null);

        setMovies(topMovies);
      } catch (err) {
        console.error("Error al obtener directores de autor:", err);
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
              <HeroBanner onLogout={() => setLoggedIn(false)} />
              <Main movies={movies} />
              <Footer />
            </div>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
