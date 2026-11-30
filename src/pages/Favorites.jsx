import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

function Favorites() {
  const { favorites, toggleFavorite } = useFavorites()

  return (
    <div className="favorites-page">
      <section className="catalog-heading">
        <p className="hero-label">YOUR PERSONAL COLLECTION</p>
        <h1>My Favorites</h1>
        <p>Kumpulan film dan series pilihanmu.</p>
      </section>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <h2>Belum ada favorit</h2>
          <p>Yuk, temukan film dan series yang kamu sukai!</p>
          <Link to="/movies" className="hero-button">
            Explore Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <div className="movie-card" key={movie.id}>
              <Link to={`/movies/${movie.id}`}>
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : 'https://placehold.co/300x450?text=No+Poster'
                  }
                  alt={movie.title || movie.name}
                />
                <h3>{movie.title || movie.name}</h3>
              </Link>
              <p>{movie.media_type === 'tv' ? 'TV Series' : 'Movie'}</p>
              <button onClick={() => toggleFavorite(movie)}>
                Hapus dari Favorit
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites