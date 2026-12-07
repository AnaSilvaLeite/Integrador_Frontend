
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
function Navbar() {
  // Controla o menu em telas menores
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Links principais
  const links = [
    { name: 'Início', path: '/home' },
    { name: 'Ambientes', path: '/environments' },
    { name: 'Sensores', path: '/sensors' },
    { name: 'Cadastro', path: '/register' },
  ]

  return (
    <header className="navbar">
      <div className="navbar-container">

        <NavLink to="/home" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">✳</span>
          <span>
            VERDE
            <small>SMART CAMPUS</small>
          </span>
        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav
          id="navbar-menu"
          className={`navbar-menu ${menuOpen ? 'active' : ''}`}
          aria-label="Navegação principal"
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}

          <NavLink
            to="/login"
            className="login-button"
            onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('refresh'); closeMenu() }}
          >
            {localStorage.getItem('token') ? 'Sair' : 'Entrar'} <span>→</span>
          </NavLink>
        </nav>

      </div>
    </header>
  )
}

export default Navbar