import { useState } from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

export default function Layout() {
  // Held here so results survive a trip to the details page and back
  const [search, setSearch] = useState({ term: "avengers", movies: [], loading: true, error: "" });

  return (
    <>
      <Nav setSearch={setSearch} />
      <main className="main">
        <Outlet context={search} />
      </main>
      <footer className="footer"> Created by Simplified. Powered by OMDBapi.</footer>
    </>
  );
}
