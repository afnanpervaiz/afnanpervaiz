import React from "react";
import { ReactTyped } from "react-typed";
import "../index.css"; // global CSS
import FadeInWrapper from "../components/FadeInWrapper";
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <h1>Hi, I'm Afnan 👋</h1>

        <ReactTyped
          strings={[  "React.js Developer  ⚛️",
            "java script Developer 🚀",
          
            "bootstrap for responsive design",
            "css frontend  Expert  💻"
          ]}
          typeSpeed={60}
          backSpeed={40}
          loop
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            color: "#60a5fa"
          }}
        />

        <p style={{ marginTop: "30px", color: "white" }}>
          Passionate about building modern web apps with clean UI & powerful frontend.
        </p>
      </div>
    </section>
  );
};

export default Hero;
