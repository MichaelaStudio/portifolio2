import useScrollAnimation from '../hooks/useScrollAnimation'

const About = () => {
  const sectionRef = useScrollAnimation()
  const textRef = useScrollAnimation({ threshold: 0.3 })

  return (
    <div className="page-container">
      <h1 ref={sectionRef} className="page-title">About Me</h1>
      <div className="about-content">
        <div ref={textRef} className="about-text">
          <p>
            I'm a passionate full-stack developer with over 4 years of experience
            creating robust and scalable web applications. I love solving complex
            problems and turning ideas into reality through code.
          </p>
          <p>
            My journey in web development started when I built my first website
            in high school. Since then, I've worked with startups and established
            companies, helping them build amazing digital products.
          </p>
          <p>
            When I'm not coding, you can find me reading tech blogs, contributing
            to open-source projects, or exploring new technologies.
          </p>

          <div className="info-grid">
            <div className="info-item">
              <strong>📍 location:</strong> debrebirhan , ET
            </div>
            <div className="info-item">
              <strong>🎓 Education:</strong> B.S. Computer Science
            </div>
            <div className="info-item">
              <strong>💼 Current:</strong> fullstack developer
            
            </div>
            <div className="info-item">
              <strong>📧 Email:</strong> michaela.masresha736@gmail.com
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About