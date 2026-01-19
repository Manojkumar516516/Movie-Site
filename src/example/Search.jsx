import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MovieGrid from "../Components/MovieGrid";
import { SEARCH_MOVIES } from "../api";


export default function Search() {
  const { query } = useParams();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(SEARCH_MOVIES(query))
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, [query]);

  return <MovieGrid movies={movies} />;
}
