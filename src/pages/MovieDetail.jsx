import ReviewForm from '../components/ReviewForm'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { favorites, toggleFavorite } = useFavorites()

  useEffect(() => {
    async function fetchDetail() {
      try {
        setLoading(true)
        setError('')
        const [movieResponse, tvResponse] = await Promise.all([
          fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=id-ID`),
          fetch(`${BASE_URL}/tv/${id}?api_key=${API_KEY}&language=id-ID`)
        ])

        if (movieResponse.ok) {
          setMovie({ ...(await movieResponse.json()), media_type: 'movie' })
        } else if (tvResponse.ok) {
          setMovie({ ...(await tvResponse.json()), media_type: 'tv' })
        } else {
          throw new Error('Detail film atau series tidak ditemukan.')
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchDetail()
  }, [id])

  if (loading) return <p className="status-message">Memuat detail...</p>
  if (error) return <p className="status-message">{error}</p>
  if (!movie) return null

  const isFavorite = favorites.some((item) => item.id === movie.id)
  const title = movie.title || movie.name

  return (
    <div className="detail-page">
      <Link to="/movies" className="back-link">← Kembali ke katalog</Link>

      <div className="detail-content">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : 'https://placehold.co/300x450?text=No+Poster'
          }
          alt={title}
        />

        <div className="detail-info">
          <p className="hero-label">
            {movie.media_type === 'tv' ? 'TV SERIES' : 'MOVIE'}
          </p>
          <h1>{title}</h1>
          <p>★ {movie.vote_average?.toFixed(1) || 'N/A'} / 10</p>
          <p>{movie.overview || 'Belum ada sinopsis tersedia.'}</p>
          <p>Genre: {movie.genres?.map((genre) => genre.name).join(', ') || 'Tidak tersedia'}</p>
          <p>Tanggal rilis: {movie.release_date || movie.first_air_date || 'Tidak tersedia'}</p>

          <button onClick={() => toggleFavorite(movie)}>
            {isFavorite ? '♥ Hapus dari Favorit' : '♡ Tambah ke Favorit'}
          </button>
        </div>
      </div>
       <ReviewForm />
    </div>
  )
}

export default MovieDetail
