import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import useScrollAnimation from '../hooks/useScrollAnimation'
import styles from '../styles/Home.module.css'

import profileImage from '../../assets/profile.jpg'

const Home = () => {
  const contentRef = useScrollAnimation()
  const imageRef = useScrollAnimation()

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        {/* Left side - Text content */}
        <div ref={contentRef} className={styles.content}>
          <h1 className={styles.heading}>
            Hi, I'm <span className={styles.name}>michaela masresha</span>
        
          </h1>
          <h2 className={styles.subtitle}>
            Full Stack Developer
          </h2>
          <p className={styles.bio}>
            I build exceptional and accessible digital experiences for the web.i'm passionate about creating clean, efficient code and bringing innovative ideas to life. With a strong background in both frontend and backend development, I specialize in crafting seamless user interfaces and robust server-side applications.

          </p>
          
          <div className={styles.buttons}>
            <Link to="/projects" className={styles.primaryBtn}>
              View My Work
            </Link>
            <Link to="/contact" className={styles.secondaryBtn}>
              Get In Touch
            </Link>
          </div>

          <div className={styles.socialLinks}>
            <a href="https://github.com/michaelastudio" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/michaela-masresha" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com/michaelamasresha" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Right side - YOUR IMAGE WITH ANIMATION */}
        <div ref={imageRef} className={styles.imageWrapper}>
          <div className={styles.imageContainer}>
            <img 
              src={profileImage} 
              alt="John Doe" 
              className={styles.profileImage}
            />
            <div className={styles.imageGlow}></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home