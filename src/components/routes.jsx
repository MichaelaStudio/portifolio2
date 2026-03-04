import { Routes, Route, NavLink } from 'react-router-dom'
import { FaHome, FaUser, FaCode, FaTools, FaEnvelope } from 'react-icons/fa'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import './styles/global.css'

const AppRoutes = () => {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Portfolio</h1>
          <ul className="nav-menu">
            <li><NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}><FaHome /> Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}><FaUser /> About</NavLink></li>
            <li><NavLink to="/projects" className={({ isActive }) => isActive ? 'active' : ''}><FaCode /> Projects</NavLink></li>
            <li><NavLink to="/skills" className={({ isActive }) => isActive ? 'active' : ''}><FaTools /> Skills</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}><FaEnvelope /> Contact</NavLink></li>
          </ul>
        </div>
      </nav>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="footer">
        <p>&copy; 2026 michaela masresha. All rights reserved.</p>
      </footer>
    </>
  )
}

export default AppRoutes