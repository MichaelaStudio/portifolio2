import skillsData from '../data/skills'
import useScrollAnimation from '../hooks/useScrollAnimation'

const Skills = () => {
  const titleRef = useScrollAnimation()
  const skillsRef = useScrollAnimation()

  return (
    <div className="page-container">
      <h1 ref={titleRef} className="page-title">My Skills</h1>
      
      <div ref={skillsRef} className="skills-container">
        {skillsData.map((category, index) => (
          <div key={index} className="skill-category">
            <h2>{category.category}</h2>
            <div className="skills-grid">
              {category.items.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills