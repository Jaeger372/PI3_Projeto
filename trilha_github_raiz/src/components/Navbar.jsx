import { Link, NavLink } from 'react-router-dom'
import { Logo } from './Icons.jsx'

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">
            <Logo />
          </span>
          <span>
            Trilha<span className="gradient-text">.estudo</span>
          </span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Criar plano
          </NavLink>
          <NavLink to="/planos" className={({ isActive }) => (isActive ? 'active' : '')}>
            Meus Planos
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
