import React from "react";
import "../index.css";import FadeInWrapper from "../components/FadeInWrapper";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        {/* Left Side - Image */}
        <div className="about-img">
          <img src="/hi.jpg" alt="About Me" />
        </div>

        {/* Right Side - Text */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Hi, I’m Afnan. A passionate Full Stack Developer specialized in
            building modern, responsive, and user-friendly web applications.
            I love turning complex problems into simple, beautiful solutions.
          </p>
          <button className="btn">Hire Me</button>
        </div>
      </div>
    </section>
  );
};

export default About;
