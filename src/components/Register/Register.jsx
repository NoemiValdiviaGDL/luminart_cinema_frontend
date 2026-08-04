import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./register.css";

function Register({ onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;

    onRegister(email, password)
      .then(() => {
        navigate("/signin", { replace: true });
      })
      .catch((err) => {
        setErrorMsg(err.message || "No se pudo registrar el usuario");
      });
  }

  return (
    <div className="register__page">
      <section className="register__header">
        <h1 className="register__header-title">LUMINART CINEMA</h1>
        <Link to="/signin" className="register__sigin-link">
          Iniciar sesión
        </Link>
      </section>

      <form
        className="register__form"
        name="register-form"
        id="register-form"
        noValidate
        onSubmit={handleSubmit}
      >
        <h2 className="register__form-title">Regístrate</h2>
        {errorMsg && <p className="auth-form__error">{errorMsg}</p>}

        <label className="register__field">
          <input
            className="register__input register__input_type-name"
            id="email"
            required
            name="email"
            placeholder="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="register__field">
          <input
            className="register__input register__input_type-password"
            id="password"
            required
            name="password"
            placeholder="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <button type="submit" className="register__button">
          Regístrate
        </button>
      </form>

      <div className="signup__link-container">
        <p className="signup__text">
          ¿Ya eres miembro?{" "}
          <Link to="/signin" className="signup__link">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
