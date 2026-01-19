import { useEffect, useState } from "react";
import MovieGrid from "../Components/MovieGrid";
import { TOP_RATED_MOVIES } from "../api";


export default function TopRated() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(TOP_RATED_MOVIES)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  return <MovieGrid movies={movies} />;
}
