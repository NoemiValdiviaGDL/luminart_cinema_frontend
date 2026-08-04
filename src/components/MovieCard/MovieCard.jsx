import "./movie-card.css";
function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=Sin+P%C3%B3ster";

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "S/F";

  return (
    <article className="movie-card">
      <div className="movie-card__image-container">
        <img
          src={posterUrl}
          alt={movie.title}
          className="movie-card__image"
          loading="lazy"
        />
      </div>
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span>{releaseYear}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
