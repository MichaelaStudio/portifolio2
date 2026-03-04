import { useState } from 'react'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import projects from '../data/projects'
import useScrollAnimation from '../hooks/useScrollAnimation'

const Projects = () => {
  const [filter, setFilter] = useState('all')
  const titleRef = useScrollAnimation()
  const projectsRef = useScrollAnimation()

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.featured)

  return (
    <div className="page-container">
      <h1 ref={titleRef} className="page-title">My Projects</h1>
      
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''} 
          onClick={() => setFilter('all')}
        >
          All Projects
        </button>
        <button 
          className={filter === 'featured' ? 'active' : ''} 
          onClick={() => setFilter('featured')}
        >
          Featured
        </button>
      </div>

      <div ref={projectsRef} className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              {project.featured && <span className="featured-badge">Featured</span>}
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects