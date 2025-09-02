// src/sections/Contact.js
import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      style={{
        paddingTop: "4rem",
        paddingBottom: "4rem",
        backgroundColor: "white", // white background
        color: "#111827", // text-gray-900
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 1.5rem" }}>
        <h2
          style={{
            fontSize: "2.25rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "2rem",
          }}
        >
          Contact Us
        </h2>

        <p
          style={{
            textAlign: "center",
            marginBottom: "2rem",
            fontSize: "1.125rem",
            color: "#4B5563",
          }}
        >
          Have a project in mind? Let's build something amazing together 🚀
        </p>

        {/* Contact Form */}
        <form
          style={{
            display: "grid",
            gap: "1rem",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            style={{
              padding: "0.75rem",
              border: "1px solid #D1D5DB",
              borderRadius: "8px",
              outline: "none",
            }}
          />
          <input
            type="email"
            placeholder="Your Email"
            style={{
              padding: "0.75rem",
              border: "1px solid #D1D5DB",
              borderRadius: "8px",
              outline: "none",
            }}
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            style={{
              padding: "0.75rem",
              border: "1px solid #D1D5DB",
              borderRadius: "8px",
              outline: "none",
            }}
          ></textarea>
          <button
            type="submit"
            style={{
              padding: "0.75rem",
              backgroundColor: "#2563EB", // blue-600
              color: "white",
              fontWeight: "600",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "#1D4ED8") // hover blue-700
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "#2563EB")
            }
          >
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div
          style={{
            textAlign: "center",
            marginTop: "2rem",
            fontSize: "1rem",
            color: "#374151",
          }}
        >
          <p>Email: afnanpervaiz987@gmail.com</p>
          <p>Phone: +92 3052512515</p>
          <p>Location: Okara, Pakistan</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
