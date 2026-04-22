import './Home.css';

const skills = ['Python', 'Java', 'C', 'DSA', 'ReactJS'];

function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero-section card">
        <div className="profile-pic-placeholder">
          <span className="profile-initials">US</span>
        </div>
        <div className="hero-text">
          <h1 className="hero-name">Uppala Siddharth</h1>
          <p className="hero-tagline">Computer Science Undergraduate · Mahindra University</p>
        </div>
      </section>

      {/* About */}
      <section className="section card">
        <h2 className="section-title">About Me</h2>
        <p className="section-body">
          Computer Science undergraduate at Mahindra University passionate about software development
          and AI, focused on building practical solutions through disciplined learning and problem-solving.
        </p>
      </section>

      {/* Research Interests */}
      <section className="section card">
        <h2 className="section-title">Research Interests</h2>
        <div className="interests-grid">
          <div className="interest-card">
            <span className="interest-icon">🤖</span>
            <div>
              <h3 className="interest-title">Artificial Intelligence & Machine Learning</h3>
              <p className="interest-desc">
                Exploring predictive modelling, clustering algorithms, and ML-driven decision support systems.
              </p>
            </div>
          </div>
          <div className="interest-card">
            <span className="interest-icon">💻</span>
            <div>
              <h3 className="interest-title">Software Development</h3>
              <p className="interest-desc">
                Building full-stack applications with clean architecture, user-centric design, and efficient algorithms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Details */}
      <section className="section card">
        <h2 className="section-title">Personal Details</h2>
        <div className="details-grid">
          <div className="detail-row">
            <span className="detail-label">Name</span>
            <span className="detail-value">Uppala Siddharth</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Phone</span>
            <span className="detail-value">+91 8977645648</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Personal Email</span>
            <a href="mailto:uplsiddharth@gmail.com" className="detail-link">uplsiddharth@gmail.com</a>
          </div>
          <div className="detail-row">
            <span className="detail-label">College Email</span>
            <a href="mailto:se23ucse241@mahindrauniversity.edu.in" className="detail-link">
              se23ucse241@mahindrauniversity.edu.in
            </a>
          </div>
          <div className="detail-row">
            <span className="detail-label">GitHub</span>
            <a
              href="https://github.com/uplsiddharth-byte"
              target="_blank"
              rel="noopener noreferrer"
              className="detail-link"
            >
              github.com/uplsiddharth-byte
            </a>
          </div>
        </div>

        <div className="skills-section">
          <h3 className="skills-heading">Skills</h3>
          <div className="skills-list">
            {skills.map((skill) => (
              <span key={skill} className="skill-badge">{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
