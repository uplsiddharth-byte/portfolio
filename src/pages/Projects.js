import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Hybrid Predictive Maintenance – NASA CMAP',
    dateRange: 'March 2025 – May 2025',
    description:
      'Used clustering and ML models to identify engine degradation stages and predict remaining useful life. Generated a risk score to support predictive maintenance decisions.',
    tags: ['Machine Learning', 'Clustering', 'Python', 'Predictive Analytics'],
    github: 'https://github.com/uplsiddharth-byte',
  },
  {
    id: 2,
    title: 'Sports Turf Booking & Activity Space Management App',
    dateRange: 'August 2024 – October 2024',
    description:
      'Designed a concept for a sports turf and activity space booking platform with a structured search-to-confirmation workflow. Defined a commission-based revenue model and applied user-centric design principles.',
    tags: ['UI/UX Design', 'Product Design', 'Revenue Modelling'],
    github: 'https://github.com/uplsiddharth-byte',
  },
  {
    id: 3,
    title: 'Snake Game in Python',
    dateRange: 'August 2023 – November 2023',
    description:
      'Designed and implemented a 2D Snake Game in Python with real-time WASD controls, dynamic food generation, and modular game loop logic. Implemented boundary and self-collision detection along with a score and high-score tracking system.',
    tags: ['Python', 'Game Development', 'Algorithms'],
    github: 'https://github.com/uplsiddharth-byte',
  },
];

function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <div className="project-header">
        <h2 className="project-title">{project.title}</h2>
        <span className="project-date">{project.dateRange}</span>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">{tag}</span>
        ))}
      </div>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="github-btn"
      >
        <svg className="github-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
            0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756
            -1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997
            .108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22
            -.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404
            11.52 11.52 0 0 1 3.003.404c2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176
            .765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22
            0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
        View on GitHub
      </a>
    </div>
  );
}

function Projects() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1 className="projects-heading">Projects</h1>
        <p className="projects-subheading">A collection of work spanning ML, product design, and software engineering.</p>
      </div>
      <div className="projects-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
