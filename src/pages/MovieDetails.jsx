import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchOmdb } from "../api";
import Poster from "../components/Poster";

const fields = ["Genre", "Writer", "Actors", "Plot", "Language", "Awards"];

export default function MovieDetails() {
  const { imdbID } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setMovie(null);
    setError("");
    window.scrollTo(0, 0);
    fetchOmdb({ i: imdbID, plot: "short" }, controller.signal)
      .then(setMovie)
      .catch((err) => err.name !== "AbortError" && setError(err.message));
    return () => controller.abort();
  }, [imdbID]);

  return (
    <div className="movie-details__container">
      <div className="movie-details__back">
        <Link to="/" className="movie-details__back-link">&larr; Back</Link>
      </div>

      {error ? (
        <p className="main__message">{error}</p>
      ) : !movie ? (
        <div className="movie-details__content">
          <div className="movie-details__poster-wrapper">
            <div className="movie-details__poster--skeleton" />
            <div className="movie-details__info--skeleton">
              <div className="movie-details__title--skeleton" />
              {[1, 2, 3].map((n) => (
                <div className="movie-details__info-line--skeleton" key={n} />
              ))}
            </div>
          </div>
          <div className="movie-details__text-wrapper">
            {fields.map((field) => (
              <div className="movie-details__detail--skeleton" key={field}>
                <div className="movie-details__detail-title--skeleton" />
                <div className="movie-details__detail-text--skeleton" />
                <div className="movie-details__detail-text--skeleton" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="movie-details__content">
          <div className="movie-details__poster-wrapper">
            <Poster src={movie.Poster} title={movie.Title} block="movie-details" element="poster" />
            <div className="movie-details__info">
              <h2 className="movie-details__title">{movie.Title}</h2>
              <p className="movie-details__year">Year: {movie.Year}</p>
              <p className="movie-details__rating">Rating: {movie.imdbRating}/10</p>
              <p className="movie-details__released">Released: {movie.Released}</p>
            </div>
          </div>
          <div className="movie-details__text-wrapper">
            {fields.map((field) => (
              <div className="movie-details__detail" key={field}>
                <h3 className="movie-details__detail-title">{field}</h3>
                <p className="movie-details__detail-text">{movie[field]}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
