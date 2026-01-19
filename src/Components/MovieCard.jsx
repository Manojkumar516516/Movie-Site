import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Card className="h-100 shadow-sm">
      <Link to={`/movie/${movie.id}`}>
        <Card.Img
          variant="top"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        />
      </Link>
      <Card.Body>
        <Card.Title className="fs-6">{movie.title}</Card.Title>
      </Card.Body>
    </Card>
  );
}
