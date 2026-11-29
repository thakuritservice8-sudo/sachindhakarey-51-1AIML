import React, { useState } from 'react';
import './App.css';

function App() {
  // State for Contact Form
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  // Portfolio Data Arrays
  const skills = [
    'MongoDB', 'Express.js', 'React.js', 'Node.js',
    'JavaScript (ES6+)', 'HTML5 & CSS3', 'Python', 'MySQL', 'Git & GitHub'
  ];

  const projects = [
    {
      title: 'Personal Expense Tracker',
      description: 'A full-stack application to track daily income and expenses with category filtering and monthly summaries.',
      tech: 'MongoDB, Express, React, Node.js'
    },
    {
      title: 'Automated Resume Analyzer & Job Tracker',
      description: 'Web portal that parses resumes, matches job keywords, and tracks application statuses.',
      tech: 'React, Node.js, Python'
    },
    {
      title: 'College Event Management System',
      description: 'Role-based portal allowing students to register for campus events and admins to manage schedules.',
      tech: 'React, REST API, MySQL'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div>
      {/* 1. Navigation Bar */}
      <nav className="navbar">
        <h3>Sachin Dhakarey</h3>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

     {/* 2. Hero Section */}
      <header className="hero">
        <img
          src="https://media.istockphoto.com/id/2154245859/vector/default-avatar-profile-icon-grey-photo-placeholder-for-social-networks-resumes-forums-and.jpg?s=612x612&w=0&k=20&c=Rh_T4F2Ko6joyAThmLNDzrOBMh2Ob-hzj6bjmyn7Zm0="
          alt="Sachin Dhakarey"
          className="profile-img"
        />
        <h1>Hi, I'm Sachin Dhakarey</h1>
        <p>Senior MCA Student (AI & ML) | Aspiring MERN Stack Developer</p>
        <a href="#projects" className="btn">View My Work</a>
      </header>

      {/* 3. About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am currently pursuing my Master of Computer Applications (MCA) with a specialization in 
          Artificial Intelligence and Machine Learning at GLA University, Mathura. I am passionate about 
          building scalable full-stack web applications using the MERN stack (MongoDB, Express.js, React, Node.js) 
          and solving real-world software engineering problems.
        </p>
      </section>

      {/* 4. Skills Section */}
      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
        </div>
      </section>

      {/* 5. Projects Section */}
      <section id="projects" className="section">
        <h2>Academic & Web Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="tech">Tech Stack: {project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        {submitted ? (
          <p style={{ color: 'green', fontWeight: 'bold' }}>
            Thank you! Your message has been sent successfully.
          </p>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        )}
      </section>

      {/* 7. Footer */}
      <footer className="footer">
        <p>© 2026 Sachin Dhakarey | Built with React.js</p>
      </footer>
    </div>
  );
}



export default App;