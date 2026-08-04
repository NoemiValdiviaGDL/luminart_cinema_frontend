import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";
function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;

    onLogin(email, password)
      .then(() => {
        navigate("/", { replace: true });
      })
      .catch((err) => {
        setErrorMsg(err.message || "Correo o contraseña incorrectos");
      });
  }
  return (
    <div className="login__page">
      <section className="login__header">
        <h1 className="login__header-title">LUMINART CINEMA</h1>
        <Link to="/signup" className="login__signup-link">
          Regístrate
        </Link>
      </section>

      <form
        className="login__form"
        name="login-form"
        id="login-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <h2 className="login__form-title">Iniciar sesión</h2>
        {errorMsg && <p className="login__error">{errorMsg}</p>}
        <label className="login__field">
          <input
            className="login__input login__input_type-name"
            id="email"
            required
            name="email"
            placeholder="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="login__field">
          <input
            className="login__input login__input_type-password"
            id="password"
            required
            name="password"
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" className="login__button">
          Iniciar sesión
        </button>
      </form>
      <div className="signin__link-container">
        <p className="signin__text">
          ¿Aún no eres miembro?{" "}
          <Link to="/signup" className="signin__link">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
