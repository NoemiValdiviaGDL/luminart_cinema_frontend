import React from "react";
import "./preloader.css";
function Preloader() {
  return (
    <div className="preloader">
      <div className="preloader__spinner"></div>
      <p className="preloader__text">Cargando obra de arte...</p>
    </div>
  );
}
export default Preloader;
