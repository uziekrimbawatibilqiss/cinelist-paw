import { Link } from 'react-router-dom'
import useMovies from '../hooks/useMovies'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'

function Home() {
  const { movies, loading, error } = useMovies()

  return (
    <div className="home-page">
      <section className="hero-section">
        <p className="hero-label">YOUR ENTERTAINMENT GUIDE</p>
        <h1>Discover Movies & Series</h1>
        <p>
          Temukan film dan series favoritmu dalam satu tempat.
          Jelajahi berbagai cerita menarik bersama CineList.
        </p>
        <Link to="/movies" className="hero-button">
          Explore Now
        </Link>
      </section>

      <section className="trending-section">
        <h2>Trending This Week</h2>

        {loading && <Loading message="Memuat film dan series..." />}
        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="movie-grid">
            {movies.slice(0, 6).map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home