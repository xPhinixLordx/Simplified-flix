import { useState } from "react";

// block is the BEM block that owns the poster: "movie-card" or "movie-details"
export default function Poster({ src, title, block, element }) {
  const [broken, setBroken] = useState(false);

  if (broken || !src || src === "N/A") {
    return <div className={`${block}__poster-placeholder`}>{title}</div>;
  }
  return <img className={`${block}__${element}`} src={src} alt={`${title} poster`} onError={() => setBroken(true)} />;
}
