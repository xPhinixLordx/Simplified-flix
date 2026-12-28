import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import MovieCard from "../components/MovieCard";

const sorters = {
  az: (a, b) => a.Title.localeCompare(b.Title),
  za: (a, b) => b.Title.localeCompare(a.Title),
  newest: (a, b) => parseInt(b.Year) - parseInt(a.Year),
  oldest: (a, b) => parseInt(a.Year) - parseInt(b.Year),
};

export default function Home() {
  const { term, movies, loading, error } = useOutletContext();
  const [sort, setSort] = useState("default");
  const sorted = sorters[sort] ? [...movies].sort(sorters[sort]) : movies;

  return (
    <>
      <div className="controls">
        <p className="controls__status">Showing: {term}</p>
        <label className="controls__label">
          Sort:
          <select className="controls__select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="az">A to Z</option>
            <option value="za">Z to A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </label>
      </div>

      {error && <p className="main__message">{error} Try another title.</p>}

      <div className="movies-grid">
        {loading
          ? Array.from({ length: 10 }, (_, i) => (
              <div className="movie-card movie-card--skeleton" key={i}>
                <div className="movie-card__img--skeleton" />
                <div className="movie-card__title--skeleton" />
                <div className="movie-card__year--skeleton" />
              </div>
            ))
          : sorted.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)}
      </div>
    </>
  );
}
