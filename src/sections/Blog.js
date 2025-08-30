import React from "react";
import { motion } from "framer-motion";

const Experience = () => {
  const experiences = [
    {
      year: "2025",
      title: "Final Year Project (FYP)",
      description:
        "Developed a smart portfolio web app using React.js, TailwindCSS and Node.js. Implemented animations, skills progress bars, and modern UI components.",
    },
    {
      year: "2024",
      title: "Web Development Internship",
      description:
        "Worked as a frontend developer intern, built responsive websites with React and TailwindCSS, and collaborated on real-world projects.",
    },
    {
      year: "2023 - 2024",
      title: "Frontend Developer - PixelSofy (Okara)",
      description:
        "Worked for 1 year at PixelSofy Okara as a frontend developer. Built dynamic websites, optimized UI/UX, and integrated modern technologies.",
    },
    {
      year: "2023",
      title: "Freelance Projects",
      description:
        "Completed freelance projects including portfolio websites, e-commerce landing pages, and business websites.",
    },
    {
      year: "2022",
      title: "Started Learning Web Development",
      description:
        "Began learning HTML, CSS, JavaScript, and React.js to build personal projects and strengthen programming skills.",
    },
  ];

  return (
    <section
      id="experience"
      style={{
        paddingTop: "4rem",
        paddingBottom: "4rem",
        backgroundColor: "#111827", // bg-gray-900
        color: "white",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1.5rem" }}>
        <h2
          style={{
            fontSize: "2.25rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "3rem",
          }}
        >
          Experience
        </h2>
        <div
          style={{
            position: "relative",
            borderLeft: "2px solid #4B5563", // border-gray-600
          }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              style={{
                marginBottom: "2.5rem",
                marginLeft: "1.5rem",
                position: "relative",
              }}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Dot */}
              <div
                style={{
                  position: "absolute",
                  left: "-0.6rem",
                  width: "1rem",
                  height: "1rem",
                  backgroundColor: "#3B82F6", // blue-500
                  borderRadius: "9999px",
                  border: "2px solid white",
                }}
              ></div>

              {/* Year */}
              <time
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontSize: "0.875rem",
                  color: "#9CA3AF", // text-gray-400
                }}
              >
                {exp.year}
              </time>

              {/* Title */}
              <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>
                {exp.title}
              </h3>

              {/* Description */}
              <p style={{ color: "#D1D5DB" }}>{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
