// API key

const API_KEY = "c45a857c193f6302f2b5061c3b85e743";
const BASE_URL = "https://api.themoviedb.org/3"; 


// Popular Movies (Home Page)
export const POPULAR_MOVIES =
  `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`;

// Top Rated Movies
export const TOP_RATED_MOVIES =
  `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`;

// Upcoming Movies
export const UPCOMING_MOVIES =
  `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`;

// Search Movies
export const SEARCH_MOVIES = (query) =>
  `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`;

// Single Movie Details
export const MOVIE_DETAILS = (movieId) =>
  `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=en-US`;
