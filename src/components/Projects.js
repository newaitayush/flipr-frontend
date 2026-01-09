import React, { useState, useEffect } from 'react';
import { getProjects } from '../services/api';
import './Projects.css';

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load projects. Please try again later.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="projects-section section">
        <div className="loading">Loading projects...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="projects-section section">
        <div className="error-message">{error}</div>
      </section>
    );
  }

  return (
    <section className="projects-section section">
      <h2 className="section-title">Our Projects</h2>
      <p className="section-subtitle">
        Explore our portfolio of successful projects and innovations
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project._id || project.id} className="project-card">
            <div className="project-image-container">
              <img 
                src={project.image || 'https://via.placeholder.com/400x300?text=Project'} 
                alt={project.name}
                className="project-image"
              />
            </div>
            <div className="project-content">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <button className="btn btn-primary read-more-btn">
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="no-data">
          <p>No projects available at the moment.</p>
        </div>
      )}
    </section>
  );
}

export default Projects;