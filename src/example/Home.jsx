import { useEffect, useState } from "react";
import MovieGrid from "../Components/MovieGrid";
import { POPULAR_MOVIES } from "../api";

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(POPULAR_MOVIES)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  return <MovieGrid movies={movies} />;
}
