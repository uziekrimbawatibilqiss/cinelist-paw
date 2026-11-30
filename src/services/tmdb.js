const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'

export async function getTrending() {
  const response = await fetch(
    `${BASE_URL}/trending/all/week?api_key=${API_KEY}&language=id-ID`
  )

  if (!response.ok) {
    throw new Error('Gagal mengambil data film dan series')
  }

  const data = await response.json()
  return data.results
}
