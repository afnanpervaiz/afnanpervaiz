import React from "react";
import "../index.css";
import FadeInWrapper from "../components/FadeInWrapper";
const projects = [
  { img: "/p1.png", title: "Project One" },
  { img: "/p2.png", title: "Project Two" },
  { img: "/p3.png", title: "Project Three" },
  { img: "/p4.png", title: "Project Four" },
  { img: "/p5.png", title: "Project Five" },
  { img: "/p6.png", title: "Project Six" },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>🚀 My Projects</h2>
        <p>Some of the cool stuff I’ve worked on.</p>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div key={i} className="project-card">
              <img src={project.img} alt={project.title} />
              <div className="overlay">
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
