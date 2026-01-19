import { Row, Col, Container } from "react-bootstrap";
import MovieCard from "./MovieCard";

export default function MovieGrid({ movies }) {
  return (
    <Container className="mt-4">
      <Row>
        {movies.map(movie => (
          <Col key={movie.id} xs={6} sm={4} md={3} lg={2} className="mb-4">
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
