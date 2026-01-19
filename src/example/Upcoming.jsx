import { useEffect, useState } from "react";
import MovieGrid from "../Components/MovieGrid";
import { UPCOMING_MOVIES } from "../api";


export default function Upcoming() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(UPCOMING_MOVIES)
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  return <MovieGrid movies={movies} />;
}
