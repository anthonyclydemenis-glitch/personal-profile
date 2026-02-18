import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkClass = ({ isActive }) => (isActive ? 'link active' : 'link')

  return (
    <nav className="navbar">
      <NavLink to="/" end className={linkClass}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkClass}>
        About
      </NavLink>
      <NavLink to="/Contact" className={linkClass}>
        Contact
      </NavLink>
    </nav>
  )
}