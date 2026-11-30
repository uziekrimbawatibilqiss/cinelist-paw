import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        CineList
      </NavLink>

      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Explore</NavLink>
        <NavLink to="/favorites">Favorites</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
