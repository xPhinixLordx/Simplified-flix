import { Link } from "react-router-dom";
import Poster from "./Poster";

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={`/${movie.imdbID}`} className="movie-card__link">
        <Poster src={movie.Poster} title={movie.Title} block="movie-card" element="img" />
        <h3 className="movie-card__title">{movie.Title}</h3>
        <p className="movie-card__year">{movie.Year}</p>
      </Link>
    </article>
  );
}
