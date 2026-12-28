import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchOmdb } from "../api";
import logo from "../assets/fes-logo.png";

export default function Nav({ setSearch }) {
  const [input, setInput] = useState("");
  const [request, setRequest] = useState({ term: "avengers" });
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const { term } = request;
    setSearch({ term, movies: [], loading: true, error: "" });

    fetchOmdb({ s: term }, controller.signal)
      .then((data) => setSearch({ term, movies: data.Search, loading: false, error: "" }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setSearch({ term, movies: [], loading: false, error: error.message });
        }
      });

    return () => controller.abort();
  }, [request, setSearch]);

  function handleSubmit(event) {
    event.preventDefault();
    const term = input.trim();
    if (!term) return;
    setRequest({ term });
    navigate("/");
  }

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        <img src={logo} alt="" className="logo__img" />
        <h1 className="logo__title">
          <span className="logo__title-accent">Simplified</span> Flix
        </h1>
      </Link>
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            type="text"
            placeholder="Search movies..."
            aria-label="Search movies"
            value={input}
            onChange={(event) => setInput(event.target.value)}
          />
          <button className="search-form__button" type="submit" aria-label="Search">
            <svg className="search-form__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </button>
        </div>
      </form>
    </nav>
  );
}
