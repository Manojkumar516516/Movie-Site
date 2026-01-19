import { Routes, Route } from "react-router-dom";
import AppNavbar from "./Components/AppNavbar";
import Home from "./example/Home";
import TopRated from "./example/TopRated";
import Upcoming from "./example/Upcoming";
import Search from "./example/Search";
import MovieDetails from "./example/MovieDetails";

export default function App() {
  return (
    <>
      <AppNavbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/top-rated" element={<TopRated />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/search/:query" element={<Search />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </>
  );
}
