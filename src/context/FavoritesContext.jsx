import { createContext, useContext, useEffect, useState } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('cinelist-favorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  })

  useEffect(() => {
    localStorage.setItem('cinelist-favorites', JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(movie) {
    setFavorites((current) => {
      const exists = current.some((item) => item.id === movie.id)

      if (exists) {
        return current.filter((item) => item.id !== movie.id)
      }

      return [...current, movie]
    })
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}