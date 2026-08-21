import "./movie-card.css";

function MovieCard({ movie, onClick }) {
  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=Sin+P%C3%B3ster";

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "S/F";

  const handleCardClick = () => {
    if (typeof onClick === "function") {
      onClick(movie);
    }
  };

  return (
    <article
      className="movie-card"
      onClick={handleCardClick}
      style={{ cursor: "pointer" }}
    >
      <div className="movie-card__image-container">
        <img
          src={posterUrl}
          alt={movie.title || movie.name}
          className="movie-card__image"
          loading="lazy"
        />
      </div>
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title || movie.name}</h3>
        <div className="movie-card__meta">
          <span>{releaseYear}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
