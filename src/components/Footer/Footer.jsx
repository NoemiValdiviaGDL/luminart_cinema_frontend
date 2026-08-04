import "./footer.css";

function Footer() {
  return (
    <div>
      <footer className="footer">
        <p className="footer__copyright">
          © {new Date().getFullYear()} Luminart Cinema. Todos los derechos
          reservados.
        </p>
      </footer>
    </div>
  );
}
export default Footer;
