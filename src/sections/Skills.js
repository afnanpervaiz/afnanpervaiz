import React, { useEffect, useState } from "react";
import "../index.css";
import FadeInWrapper from "../components/FadeInWrapper";
const skillsData = [
  { name: "HTML ", level: 100, color: "#f97316" },
  { name: "JavaScript", level: 85, color: "#eab308" },
  { name: "React.js", level: 80, color: "#60a5fa" },
  { name: "bootsrap", level: 75, color: "#22c55e" },
  { name: "css", level: 100, color: "#10b981" },
  { name: "sql", level: 80, color: "#a855f7" },
];

const Skills = () => {
  const [progress, setProgress] = useState(skillsData.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) =>
        prev.map((val, i) =>
          val < skillsData[i].level ? val + 1 : val
        )
      );
    }, 30); // speed (ms)

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>⚡ My Skills</h2>
        <p>Technologies I have worked with and keep improving every day.</p>

        <div className="skills-list">
          {skillsData.map((skill, i) => (
            <div key={i} className="skill">
              <div className="skill-header">
                <span>{skill.name}</span>
                <span>{progress[i]}%</span>
              </div>
              <div className="skill-bar">
                <div
                  className="skill-fill"
                  style={{
                    width: `${progress[i]}%`,
                    background: skill.color,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
