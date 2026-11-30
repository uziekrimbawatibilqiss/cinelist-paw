import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useMovies from '../hooks/useMovies'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'

function Movies() {
  const { movies, loading, error } = useMovies()
  const [searchParams, setSearchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('popular')
  const [page, setPage] = useState(1)

  const search = searchParams.get('search') || ''
  const type = searchParams.get('type') || 'all'

  const filteredMovies = useMemo(() => {
    let result = [...movies]

    if (search) {
      result = result.filter((movie) =>
        (movie.title || movie.name || '')
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    }

    if (type !== 'all') {
      result = result.filter((movie) => movie.media_type === type)
    }

    if (sortBy === 'rating') {
      result.sort((a, b) => b.vote_average - a.vote_average)
    } else if (sortBy === 'title') {
      result.sort((a, b) =>
        (a.title || a.name || '').localeCompare(b.title || b.name || '')
      )
    }

    return result
  }, [movies, search, type, sortBy])

  const itemsPerPage = 8
  const totalPages = Math.max(1, Math.ceil(filteredMovies.length / itemsPerPage))
  const currentPage = Math.min(page, totalPages)
  const displayedMovies = filteredMovies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  function updateSearch(value) {
    setSearchParams(value ? { search: value, type } : type === 'all' ? {} : { type })
    setPage(1)
  }

  function updateType(value) {
    setSearchParams(value === 'all' ? (search ? { search } : {}) : { search, type: value })
    setPage(1)
  }

  return (
    <div className="catalog-page">
      <section className="catalog-heading">
        <p className="hero-label">EXPLORE CINEVERSE</p>
        <h1>Movie & Series Catalog</h1>
        <p>Temukan tontonan yang cocok untuk menemani waktu luangmu.</p>
      </section>

      <section className="catalog-controls">
        <input
          type="text"
          placeholder="Cari judul film atau series..."
          value={search}
          onChange={(event) => updateSearch(event.target.value)}
        />

        <select value={type} onChange={(event) => updateType(event.target.value)}>
          <option value="all">Semua</option>
          <option value="movie">Film</option>
          <option value="tv">Series</option>
        </select>

        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="popular">Popularitas</option>
          <option value="rating">Rating tertinggi</option>
          <option value="title">Judul A-Z</option>
        </select>
      </section>

      {loading && <Loading message="Memuat katalog..." />}
      {error && <p>{error}</p>}

      {!loading && !error && displayedMovies.length === 0 && (
        <p>Film atau series tidak ditemukan.</p>
      )}

      {!loading && !error && (
        <div className="movie-grid">
          {displayedMovies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}

      {!loading && !error && filteredMovies.length > 0 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>
          <span>Halaman {currentPage} dari {totalPages}</span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Movies