import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const title = movie.title || movie.name

  return (
    <Link to={`/movies/${movie.id}`} className="movie-card">
      <img
        src={
          movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : 'https://placehold.co/300x450?text=No+Poster'
        }
        alt={title}
      />
      <h3>{title}</h3>
      <p>{movie.media_type === 'tv' ? 'TV Series' : 'Movie'}</p>
      <p>★ {movie.vote_average?.toFixed(1) || 'N/A'}</p>
    </Link>
  )
}

export default MovieCard