import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { Container, Row, Col, Badge } from "react-bootstrap";
import { MOVIE_DETAILS } from "../api";


export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(MOVIE_DETAILS(id))
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <Container className="mt-5">
      <Row>
        <Col md={4}>
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="img-fluid rounded"
          />
        </Col>
        <Col md={8}>
          <h2>{movie.title}</h2>
          <p>{movie.overview}</p>
          <Badge bg="warning" text="dark">⭐ {movie.vote_average}</Badge>
          <p className="mt-2">Release: {movie.release_date}</p>
        </Col>
      </Row>
    </Container>
  );
}
